import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function LoginForm() {
  const { t } = useTranslation();
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:3000/api/auth/login-step1", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) return setError(data.message || t("login.error"));

      setStep("otp");
    } catch {
      setError(t("login.connectionError"));
    }
  };

  const handleStep2 = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:3000/api/auth/login-step2", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();
      if (!res.ok) return setError(data.message || t("login.otpError"));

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
        <div className="flex justify-center">
          <div className="bg-indigo-500 rounded-full p-3">
            <span className="text-2xl font-bold text-white">🔐</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold">{t("login.title")}</h2>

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
