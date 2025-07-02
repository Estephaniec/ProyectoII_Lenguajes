import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";

interface ModalPurchaseProps {
  type: "success" | "error"; // Tipo de mensaje que se mostrará
  message: string;           // Texto principal del modal
  onClose: () => void;       // Función que se ejecuta al cerrar el modal
}

export default function ModalPurchase({ type, message, onClose }: ModalPurchaseProps) {
  const { t } = useTranslation();
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Auto-cierre del modal después de 2.5 segundos
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onClose, 300); // Espera a que termine la animación de salida
    }, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <AnimatePresence>
      {show && (
        // Fondo semitransparente con desenfoque
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm"
        >
          {/* Contenedor del modal animado */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`p-8 rounded-3xl shadow-2xl w-[90%] max-w-xl text-center ${
              type === "success" ? "bg-green-100" : "bg-red-100"
            }`}
          >
            {/* Ícono check o equis según el tipo */}
            <div className="flex justify-center mb-6">
              {type === "success" ? (
                <div className="bg-green-500 rounded-full p-4 shadow-lg">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              ) : (
                <div className="bg-red-500 rounded-full p-4 shadow-lg">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              )}
            </div>

            {/* Mensaje principal */}
            <h2 className="text-2xl font-bold text-gray-800 mb-4">{message}</h2>

            {/* Botón de cerrar manualmente */}
            <button
              onClick={() => {
                setShow(false);
                setTimeout(onClose, 300);
              }}
              className="mt-2 text-white bg-gray-800 hover:bg-gray-900 px-4 py-2 rounded-lg transition"
            >
              {t("modalPurchase.closeBtn")}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
