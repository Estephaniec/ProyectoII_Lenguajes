import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { fetchWithAuth } from "../utils/fetchWithAuth";
import FlightCard from "../components/FlightCard";
import type { Purchase } from "../models/Purchase";
import HeaderBar from "../components/HeaderBar";

export default function PurchaseHistory() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWithAuth("http://localhost:3000/api/purchase/history", {}, navigate)
      .then(res => {
        if (!res.ok) throw new Error("Error");
        return res.json();
      })
      .then(data => {
        setPurchases(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [navigate]);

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
        showTimezone={false}
        rightButtonPath="/"
        rightButtonLabel={t("Home")}
      />

      <h1 className="text-3xl font-bold mb-6">{t("Purchase history")}</h1>

      {purchases.length === 0 ? (
        <p className="text-center text-gray-400">{t("noPurchases")}</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {purchases.map((p) => (
            <div key={p._id} className="space-y-2">
              <p className="text-sm text-indigo-400 font-semibold">
                🛒 {t("Purchase date")}: {new Date(p.date).toLocaleDateString()}
              </p>
              <FlightCard flight={p.flight} showButton={false} t={t} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
