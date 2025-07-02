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

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Estado para los datos originales sin traducir
  const [flightsRaw, setFlightsRaw] = useState<Flight[]>([]);
  // Estado para los vuelos traducidos según idioma activo
  const [flights, setFlights] = useState<Flight[]>([]);
  const [timezone, setTimezone] = useState("America/Costa_Rica");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modal, setModal] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Carga inicial de vuelos, guardamos originales en flightsRaw
  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    if (!accessToken || !refreshToken) {
      navigate("/login");
      return;
    }

    let pollingInterval: ReturnType<typeof setInterval>;

    const fetchFlights = () => {
      fetchWithAuth("http://localhost:3000/api/flights", {}, navigate)
        .then((res) => {
          if (!res.ok) throw new Error("Error fetching flights");
          return res.json();
        })
        .then((data: Flight[]) => {
          setFlightsRaw((prev) => {
            const oldIds = prev.map((f) => f._id).join(",");
            const newIds = data.map((f) => f._id).join(",");
            if (oldIds !== newIds) return data;
            return prev; // no cambia si son iguales
          });
          setLoading(false);
        })
        .catch(() => {
          setError(t("home.errorLoading"));
          setLoading(false);
        });
    };

    // Primera carga
    fetchFlights();

    // Polling cada 15s
    pollingInterval = setInterval(fetchFlights, 15000);

    // Limpiar intervalo al desmontar
    return () => {
      clearInterval(pollingInterval);
    };
  }, [t, navigate]);


  // Cuando cambia el idioma o los vuelos originales, traducimos y seteamos flights
  useEffect(() => {
    const lang = i18n.language;

    const translated = flightsRaw.map((flight) => ({
      ...flight,
      originCountry: countryMap[lang][flight.originCountry] || flight.originCountry,
      destinationCountry: countryMap[lang][flight.destinationCountry] || flight.destinationCountry,
    }));

    setFlights(translated);
  }, [i18n.language, flightsRaw]);

  const handlePurchase = async (flightId: string) => {
    const res = await fetchWithAuth(
      `http://localhost:3000/api/purchase/${flightId}`,
      { method: "POST" },
      navigate
    );

    if (res.ok) {
      setModal({ type: "success", message: t("home.purchaseSuccess") });
    } else {
      const data = await res.json();

      const backendMessage = data?.message;
      const translated =
        backendMessage === "Ya has comprado este vuelo"
          ? t("home.alreadyPurchased")
          : t("home.purchaseFailed");

      setModal({ type: "error", message: translated });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500 text-center">{error}</p>;
  }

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
      {modal && (
        <ModalPurchase
          type={modal.type}
          message={modal.message}
          onClose={() => setModal(null)}
        />
      )}

      <HeaderBar
        timezone={timezone}
        onTimezoneChange={setTimezone}
        showTimezone={true}
        rightButtonPath="/history"
        rightButtonLabel={t("home.purchaseHistory")}
      />

      <h2 className="text-2xl font-bold mb-6">{t("home.welcome")}</h2>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
