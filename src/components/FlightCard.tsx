import type { Flight } from "../models/Flight";

interface Props {
  flight: Flight;
  timezone?: string;
  onPurchase?: () => void; // Solo se pasa si se va a usar botón
  showButton?: boolean;
  t: (key: string) => string;
}

export default function FlightCard({ flight, timezone, onPurchase, showButton = false, t }: Props) {
  const departureLocal = new Date(flight.departureUTC).toLocaleString("es-CR", {
    timeZone: flight.originTimezone,
  });
  const arrivalLocal = new Date(flight.arrivalUTC).toLocaleString("es-CR", {
    timeZone: flight.destinationTimezone,
  });

  const departureUserTZ = timezone
    ? new Date(flight.departureUTC).toLocaleString("es-CR", { timeZone: timezone })
    : null;
  const arrivalUserTZ = timezone
    ? new Date(flight.arrivalUTC).toLocaleString("es-CR", { timeZone: timezone })
    : null;

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-5 rounded-2xl shadow-xl space-y-2 border border-gray-700 hover:border-indigo-500 transition duration-200">
      <p><strong>✈️ {t("flight.code")}:</strong> {flight.code}</p>
      <p><strong>🛫 {t("flight.originCountry")}:</strong> {flight.originCountry}</p>
      <p><strong>🧳 {t("flight.originAirport")}:</strong> {flight.originAirport}</p>
      <p><strong>🛬 {t("flight.destinationCountry")}:</strong> {flight.destinationCountry}</p>
      <p><strong>🧳 {t("flight.destinationAirport")}:</strong> {flight.destinationAirport}</p>
      <p><strong>🕒 {t("flight.departureLocal")}:</strong> {departureLocal}</p>
      <p><strong>🕓 {t("flight.arrivalLocal")}:</strong> {arrivalLocal}</p>
      {departureUserTZ && (
        <>
          <p><strong>🌍 {t("flight.departureUserTZ")}:</strong> {departureUserTZ}</p>
          <p><strong>🌍 {t("flight.arrivalUserTZ")}:</strong> {arrivalUserTZ}</p>
        </>
      )}
      {showButton && (
        <button
          onClick={onPurchase}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded font-semibold transition transform hover:scale-105 w-full mt-2"
        >
          {t("flight.purchase")}
        </button>
      )}
    </div>
  );
}
