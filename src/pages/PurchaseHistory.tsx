import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { fetchWithAuth } from "../utils/fetchWithAuth";
import FlightCard from "../components/FlightCard";
import type { Purchase } from "../models/Purchase";
import HeaderBar from "../components/HeaderBar";
import { countryMap } from "../utils/countryMap";
import i18n from "../../i18n";

export default function PurchaseHistory() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Datos originales sin traducir
  const [purchasesRaw, setPurchasesRaw] = useState<Purchase[]>([]);
  // Datos traducidos con país traducido
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [timezone, setTimezone] = useState("America/Costa_Rica");  // <--- estado de zona horaria

  // Carga inicial
  useEffect(() => {
    fetchWithAuth("http://localhost:3000/api/purchase/history", {}, navigate)
      .then(res => {
        if (!res.ok) throw new Error("Error");
        return res.json();
      })
      .then(data => {
        setPurchasesRaw(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [navigate]);

  // Traducción según idioma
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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <HeaderBar
        showTimezone={true}
        timezone={timezone}
        onTimezoneChange={setTimezone}
        rightButtonPath="/"
        rightButtonLabel={t("history.homeBtn")}
      />

      <h1 className="text-3xl font-bold mb-6">{t("history.title")}</h1>

      {purchases.length === 0 ? (
        <p className="text-center text-gray-400">{t("history.noPurchases")}</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {purchases.map((p) => (
            <div key={p._id} className="space-y-2">
              <p className="text-sm text-indigo-400 font-semibold">
                🛒 {t("history.purchaseDate")}: {new Date(p.date).toLocaleDateString()}
              </p>
              <FlightCard 
                flight={p.flight} 
                showButton={false} 
                t={t} 
                timezone={timezone}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
