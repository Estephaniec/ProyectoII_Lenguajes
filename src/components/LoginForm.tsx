import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { API_BASE } from "../utils/api";
import { useTranslation } from "react-i18next";

export default function LoginForm() {
  const { t } = useTranslation();
  const [step, setStep] = useState<"credentials" | "otp">("credentials"); // Controla en qué paso del login está el usuario
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Primer paso: envía email y contraseña para validación
  const handleStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/auth/login-step1`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) return setError(data.message || t("login.error"));

      // Si las credenciales son válidas, se pasa al paso de OTP
      setStep("otp");
    } catch {
      setError(t("login.connectionError"));
    }
  };

  // Segundo paso: envía el código OTP para autenticación final
  const handleStep2 = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${API_BASE}/api/auth/login-step2`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();
      if (!res.ok) return setError(data.message || t("login.otpError"));

      // Guarda los tokens en localStorage y redirige al home
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
      navigate("/home");
    } catch {
      setError(t("login.connectionError"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md text-center text-white space-y-6">


        <h2 className="text-2xl font-bold">{t("login.title")}</h2>

        {/* Paso 1: email y contraseña */}
        {step === "credentials" ? (
          <form onSubmit={handleStep1} className="bg-gray-800 p-6 rounded-xl space-y-4 shadow-md">
            <input
              type="email"
              placeholder={t("login.email")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-900 text-white border border-gray-700 px-3 py-2 rounded-md"
              required
            />
            <input
              type="password"
              placeholder={t("login.password")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-900 text-white border border-gray-700 px-3 py-2 rounded-md"
              required
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md">
              {t("login.continue")}
            </button>
          </form>
        ) : (
          // Paso 2: código OTP
          <form onSubmit={handleStep2} className="bg-gray-800 p-6 rounded-xl space-y-4 shadow-md">
            <input
              type="text"
              placeholder={t("login.otpPlaceholder")}
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full bg-gray-900 text-white border border-gray-700 px-3 py-2 rounded-md"
              required
              maxLength={6}
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md">
              {t("login.loginBtn")}
            </button>
          </form>
        )}

        {/* Enlace a registro */}
        <p className="text-sm text-gray-400">
          {t("login.noAccount")}{" "}
          <Link to="/register" className="text-indigo-400 hover:underline">
            {t("login.register")}
          </Link>
        </p>
      </div>
    </div>
  );
}
