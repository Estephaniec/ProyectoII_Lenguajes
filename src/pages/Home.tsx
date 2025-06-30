import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { fetchWithAuth } from "../utils/fetchWithAuth";
import type { Flight } from "../models/Flight";

export default function Home() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [flights, setFlights] = useState<Flight[]>([]);
  const [timezone, setTimezone] = useState("America/Costa_Rica");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");
    if (!accessToken || !refreshToken) {
      navigate("/login");
      return;
    }

    fetchWithAuth("http://localhost:3000/api/flights", {}, navigate)
      .then((res) => {
        if (!res.ok) throw new Error("Error fetching flights");
        return res.json();
      })
      .then((data: Flight[]) => {
        setFlights(data);
        setLoading(false);
      })
      .catch(() => {
        setError(t("errorLoading"));
        setLoading(false);
      });
  }, [t, navigate]);

  const handlePurchase = async (flightId: string) => {
    const res = await fetchWithAuth(
      `http://localhost:3000/api/purchase/${flightId}`,
      {
        method: "POST",
      },
      navigate
    );

    if (res.ok) {
      alert(t("purchaseSuccess"));
    } else {
      alert(t("purchaseError"));
    }
  };

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500"></div>
      </div>
    );
  }

  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="p-4 text-white bg-gray-900 min-h-screen">
      <header className="flex flex-wrap gap-4 justify-between items-center mb-6 bg-gray-800 p-4 rounded-xl shadow-lg sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <label className="text-sm">{t("timezone")}</label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="bg-gray-800 border border-indigo-500 text-white rounded px-2 py-1 focus:ring-2 focus:ring-indigo-600"
          >
            <option value="America/Costa_Rica">Costa Rica</option>
            <option value="America/New_York">New York</option>
            <option value="Europe/Madrid">Madrid</option>
            <option value="Asia/Tokyo">Japón</option>
            <option value="America/Argentina/Buenos_Aires">Buenos Aires</option>
            <option value="Europe/London">Londres</option>
            <option value="UTC">UTC</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm">{t("changeLanguage")}</label>
          <select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            className="bg-gray-800 border border-indigo-500 text-white rounded px-2 py-1 focus:ring-2 focus:ring-indigo-600"
          >
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition"
        >
          {t("logout")}
        </button>
      </header>

      <h2 className="text-2xl font-bold mb-6">{t("welcome")}</h2>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {flights.map((f) => {
          const departureLocal = new Date(f.departureUTC).toLocaleString("es-CR", {
            timeZone: f.originTimezone,
          });
          const arrivalLocal = new Date(f.arrivalUTC).toLocaleString("es-CR", {
            timeZone: f.destinationTimezone,
          });
          const departureUserTZ = new Date(f.departureUTC).toLocaleString("es-CR", {
            timeZone: timezone,
          });
          const arrivalUserTZ = new Date(f.arrivalUTC).toLocaleString("es-CR", {
            timeZone: timezone,
          });

          return (
            <div
              key={f._id}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-5 rounded-2xl shadow-xl space-y-2 border border-gray-700 hover:border-indigo-500 transition duration-200"
            >
              <p><strong>✈️ {t("flightCode")}:</strong> {f.code}</p>
              <p><strong>🛫 {t("origin country")}:</strong> {f.originCountry}</p>
              <p><strong>🧳 {t("origin airport")}:</strong> {f.originAirport}</p>
              <p><strong>🛬 {t("destination")}:</strong> {f.destinationCountry}</p>
              <p><strong>🧳 {t("destination airport")}:</strong> {f.destinationAirport}</p>
              <p><strong>🕒 {t("departureLocal")}:</strong> {departureLocal}</p>
              <p><strong>🕓 {t("arrivalLocal")}:</strong> {arrivalLocal}</p>
              <p><strong>🌍 {t("departureUserTZ")}:</strong> {departureUserTZ}</p>
              <p><strong>🌍 {t("arrivalUserTZ")}:</strong> {arrivalUserTZ}</p>
              <button
                onClick={() => handlePurchase(f._id)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded font-semibold transition transform hover:scale-105 w-full mt-2"
              >
                {t("purchase")}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
