import { Plane, PlaneTakeoff, PlaneLanding, MapPin, Clock, Globe } from "lucide-react";
import type { Flight } from "../models/Flight";

interface Props {
  flight: Flight;
  timezone?: string;               // Zona horaria seleccionada por el usuario (opcional)
  onPurchase?: () => void;        // Función que se ejecuta al hacer clic en el botón de compra (opcional)
  showButton?: boolean;           // Si se debe mostrar el botón de compra
  t: (key: string) => string;     // Función de traducción (i18next)
}

export default function FlightCard({ flight, timezone, onPurchase, showButton = false, t }: Props) {
  // Fecha de salida y llegada en la zona horaria del aeropuerto de origen y destino
  const departureLocal = new Date(flight.departureUTC).toLocaleString("es-CR", {
    timeZone: flight.originTimezone,
  });
  const arrivalLocal = new Date(flight.arrivalUTC).toLocaleString("es-CR", {
    timeZone: flight.destinationTimezone,
  });

  // Fecha de salida y llegada convertidas a la zona horaria del usuario
  const departureUserTZ = timezone
    ? new Date(flight.departureUTC).toLocaleString("es-CR", { timeZone: timezone })
    : null;
  const arrivalUserTZ = timezone
    ? new Date(flight.arrivalUTC).toLocaleString("es-CR", { timeZone: timezone })
    : null;

  // Componente interno para mostrar un ícono, una etiqueta y su valor
  const Label = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
    <p className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-indigo-400" />
      <strong>{label}:</strong> {value}
    </p>
  );

  return (
    <div className="w-full bg-gradient-to-br from-gray-800 to-gray-900 p-5 rounded-2xl shadow-xl space-y-2 border border-gray-700 hover:border-indigo-500 transition duration-200">
      <Label icon={Plane} label={t("flight.code")} value={flight.code} />
      <Label icon={PlaneTakeoff} label={t("flight.originCountry")} value={flight.originCountry} />
      <Label icon={MapPin} label={t("flight.originAirport")} value={flight.originAirport} />
      <Label icon={PlaneLanding} label={t("flight.destinationCountry")} value={flight.destinationCountry} />
      <Label icon={MapPin} label={t("flight.destinationAirport")} value={flight.destinationAirport} />
      <Label icon={Clock} label={t("flight.departureLocal")} value={departureLocal} />
      <Label icon={Clock} label={t("flight.arrivalLocal")} value={arrivalLocal} />
      
      {/* Muestra horarios en la zona horaria del usuario*/}
      {departureUserTZ && (
        <>
          <Label icon={Globe} label={t("flight.departureUserTZ")} value={departureUserTZ} />
          <Label icon={Globe} label={t("flight.arrivalUserTZ")} value={arrivalUserTZ!} />
        </>
      )}

      {/* Botón para realizar la compra del vuelo */}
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
