import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Index() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      navigate("/home");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      <h1 className="text-4xl font-bold mb-4">{t("index.welcomeTitle")}</h1>
      <p className="mb-8 text-center max-w-xl">
        {t("index.welcomeText")}
      </p>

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
