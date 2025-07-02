import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Index() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Verifica si el usuario ya está autenticado
  // Si existe un token válido en localStorage, redirige directamente a /home
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      navigate("/home");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      {/* Título principal de bienvenida */}
      <h1 className="text-4xl font-bold mb-4">{t("index.welcomeTitle")}</h1>
      {/* Pequeña descripción del sitio */}
      <p className="mb-8 text-center max-w-xl">
        {t("index.welcomeText")}
      </p>

      {/* Botones para ir a login o registro */}
      <div className="space-x-4">
        <Link
          to="/login"
          className="px-6 py-3 bg-indigo-600 rounded-md hover:bg-indigo-700 transition"
        >
          {t("index.loginBtn")}
        </Link>
        <Link
          to="/register"
          className="px-6 py-3 border border-indigo-600 rounded-md hover:bg-indigo-700 hover:text-white transition"
        >
          {t("index.registerBtn")}
        </Link>
      </div>
    </div>
  );
}
