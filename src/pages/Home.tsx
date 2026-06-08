import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { fetchWithAuth } from "../utils/fetchWithAuth";
import type { Flight } from "../models/Flight";
import ModalPurchase from "../components/ModalPurchase";
import FlightCard from "../components/FlightCard";
import HeaderBar from "../components/HeaderBar";
import { countryMap } from "../utils/countryMap";
import i18n from "../../i18n";
import { API_BASE } from "../utils/api";

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Estado que guarda la lista de vuelos recibidos directamente del backend (sin traducción)
  const [flightsRaw, setFlightsRaw] = useState<Flight[]>([]);
  // Estado que almacena los vuelos ya traducidos según el idioma activo
  const [flights, setFlights] = useState<Flight[]>([]);
  // Zona horaria seleccionada para mostrar horarios localizados para el usuario
  const [timezone, setTimezone] = useState("America/Costa_Rica");
  // Indicador para mostrar estado de carga mientras se obtienen los vuelos
  const [loading, setLoading] = useState(true);
  // Mensaje de error en caso de fallas al obtener datos
  const [error, setError] = useState("");
  // Estado para mostrar modal de notificaciones (éxito o error) al realizar una compra
  const [modal, setModal] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // useEffect para cargar inicialmente la lista de vuelos desde el backend
  useEffect(() => {
    // Verificar si el usuario tiene tokens de autenticación; si no, redirigir al login
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    if (!accessToken || !refreshToken) {
      navigate("/login");
      return;
    }

    let pollingInterval: ReturnType<typeof setInterval>;

    // Función para hacer fetch a la API y actualizar la lista de vuelos
    const fetchFlights = () => {
      fetchWithAuth(`${API_BASE}/api/flights`, {}, navigate)
        .then((res) => {
          if (!res.ok) throw new Error("Error fetching flights");
          return res.json();
        })
        .then((data: Flight[]) => {
          // Solo actualizar el estado si la lista de vuelos ha cambiado para evitar renders innecesarios
          setFlightsRaw((prev) => {
            const oldIds = prev.map((f) => f._id).join(",");
            const newIds = data.map((f) => f._id).join(",");
            if (oldIds !== newIds) return data;
            return prev; // No cambia si las listas son iguales
          });
          setLoading(false);
        })
        .catch(() => {
          setError(t("home.errorLoading"));
          setLoading(false);
        });
    };

    // Llamada inicial para cargar los vuelos
    fetchFlights();

    // Polling: ayuda a refrescar la lista cada 15 segundos para mostrar vuelos nuevos sin recargar la página
    pollingInterval = setInterval(fetchFlights, 15000);

    // Limpiar intervalo
    return () => {
      clearInterval(pollingInterval);
    };
  }, [t, navigate]);

  // useEffect para traducir los nombres de países de los vuelos cuando cambian el idioma
  useEffect(() => {
    const lang = i18n.language;

    // Mapear la lista original de vuelos agregando traducciones a países usando countryMap
    const translated = flightsRaw.map((flight) => ({
      ...flight,
      originCountry: countryMap[lang][flight.originCountry] || flight.originCountry,
      destinationCountry: countryMap[lang][flight.destinationCountry] || flight.destinationCountry,
    }));

    setFlights(translated);
  }, [i18n.language, flightsRaw]);

  // Función para manejar la compra de un vuelo
  const handlePurchase = async (flightId: string) => {
    const res = await fetchWithAuth(
      `${API_BASE}/api/purchase/${flightId}`,
      { method: "POST" },
      navigate
    );

    if (res.ok) {
      // Mostrar modal de éxito si la compra fue exitosa
      setModal({ type: "success", message: t("home.purchaseSuccess") });
    } else {
      // Mostrar modal de error con mensaje traducido según respuesta del backend
      const data = await res.json();
      const backendMessage = data?.message;
      const translated =
        backendMessage === "Ya has comprado este vuelo"
          ? t("home.alreadyPurchased")
          : t("home.purchaseFailed");

      setModal({ type: "error", message: translated });
    }
  };

  // Mostrar spinner mientras se cargan los vuelos
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500"></div>
      </div>
    );
  }

  // Mostrar mensaje de error si la carga falló
  if (error) {
    return <p className="text-red-500 text-center">{error}</p>;
  }

  // Mostrar mensaje si no hay vuelos disponibles después de la carga
  if (!loading && flights.length === 0) {
    return (
      <div className="p-4 text-white bg-gray-900 min-h-screen">
        <HeaderBar
          timezone={timezone}
          onTimezoneChange={setTimezone}
          showTimezone={true}
          rightButtonPath="/history"
          rightButtonLabel={t("home.purchaseHistory")}
        />
        <h2 className="text-2xl font-bold mb-6">{t("home.welcome")}</h2>
        <p className="text-center text-gray-400">{t("home.noFlights")}</p>
      </div>
    );
  }

  return (
    <div className="p-4 text-white bg-gray-900 min-h-screen">
      {/* Modal de notificaciones para mostrar resultados de compra */}
      {modal && (
        <ModalPurchase
          type={modal.type}
          message={modal.message}
          onClose={() => setModal(null)}
        />
      )}

      {/* Barra superior con selección de zona horaria y botón para historial de compras */}
      <HeaderBar
        timezone={timezone}
        onTimezoneChange={setTimezone}
        showTimezone={true}
        rightButtonPath="/history"
        rightButtonLabel={t("home.purchaseHistory")}
      />

      <h2 className="text-2xl font-bold mb-6">{t("home.welcome")}</h2>

      {/* Lista de vuelos, usando el componente FlightCard y botón para comprar */}
      <div className="flex flex-col gap-6">
        {flights.map((flight) => (
          <FlightCard
            key={flight._id}
            flight={flight}
            timezone={timezone}
            onPurchase={() => handlePurchase(flight._id)}
            showButton
            t={t}
          />
        ))}
      </div>
    </div>
  );
}
