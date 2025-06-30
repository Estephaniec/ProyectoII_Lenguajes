import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [flights, setFlights] = useState([]);
  const [timezone, setTimezone] = useState("America/Costa_Rica");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      navigate("/login");
      return;
    }

    fetch("http://localhost:3000/api/flights", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error fetching flights");
        return res.json();
      })
      .then((data) => {
        setFlights(data);
        setLoading(false);
      })
      .catch(() => {
        setError(t("errorLoading"));
        setLoading(false);
      });
  }, [t, navigate]);

  const handlePurchase = async (flightId: string) => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    const res = await fetch(`http://localhost:3000/api/purchase/${flightId}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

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

  if (loading) return <p>{t("loading")}</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4 text-white bg-gray-900 min-h-screen">
      <header className="flex justify-between items-center mb-4">
        <div>
          <label className="mr-2">{t("timezoneLabel")}</label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded p-1"
          >
            <option value="America/Costa_Rica">Costa Rica</option>
            <option value="America/New_York">New York</option>
            <option value="Europe/Madrid">Madrid</option>
            <option value="UTC">UTC</option>
          </select>
        </div>

        <div>
          <label className="mr-2">{t("changeLanguage")}</label>
          <select
            value={i18n.language}
            onChange={(e) => changeLanguage(e.target.value)}
            className="bg-gray-800 border border-gray-600 rounded p-1"
          >
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          {t("logout")}
        </button>
      </header>

      <h2 className="text-2xl font-bold mb-4">{t("welcome")}</h2>

      <div className="space-y-4">
        {flights.map((f: any) => {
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
              className="bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center"
            >
              <div>
                <p>
                  <strong>{t("flightCode")}: </strong> {f.code}
                </p>
                <p>
                  <strong>{t("origin")}: </strong> {f.origin}
                </p>
                <p>
                  <strong>{t("destination")}: </strong> {f.destination}
                </p>
                <p>
                  <strong>{t("departureLocal")}: </strong> {departureLocal}
                </p>
                <p>
                  <strong>{t("arrivalLocal")}: </strong> {arrivalLocal}
                </p>
                <p>
                  <strong>{t("departureUserTZ")}: </strong> {departureUserTZ}
                </p>
                <p>
                  <strong>{t("arrivalUserTZ")}: </strong> {arrivalUserTZ}
                </p>
              </div>
              <button
                onClick={() => handlePurchase(f._id)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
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
