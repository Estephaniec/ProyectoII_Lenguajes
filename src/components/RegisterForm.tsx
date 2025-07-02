import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function RegisterForm() {
  const { t } = useTranslation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(""); // Limpiar errores previos
    try {
      const response = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || t("register.registerError"));
      }

      const data: { qr: string } = await response.json();
      setQrCode(data.qr);
    } catch (error: any) {
      setErrorMessage(t("register.registerError") + ": " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="w-full max-w-md text-center text-white space-y-6">
        <div className="flex justify-center">
          <div className="bg-indigo-500 rounded-full p-3">
            <span className="text-2xl font-bold text-white">👩🏽‍✈️👨🏽‍✈️</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold">{t("register.title")}</h2>

        {errorMessage && (
          <div className="bg-red-800 border border-red-500 text-red-200 px-4 py-3 rounded-lg text-sm text-left">
            {errorMessage}
          </div>
        )}

        <form
          onSubmit={handleRegister}
          className="bg-gray-800 p-6 rounded-xl space-y-4 shadow-md"
        >
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              {t("register.fullName")}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md bg-gray-900 text-white border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              {t("register.email")}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md bg-gray-900 text-white border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">
              {t("register.password")}
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md bg-gray-900 text-white border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md transition"
          >
            {t("register.registerBtn")}
          </button>
        </form>

        <p className="text-sm text-gray-400">
          {t("register.alreadyAccount")}{" "}
          <Link to="/login" className="text-indigo-400 hover:underline">
            {t("register.login")}
          </Link>
        </p>

        {qrCode && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-300 mb-2">{t("register.qrInfo1")}</p>
            <img src={qrCode} alt="QR Code" className="mx-auto w-40 h-40" />
            <p className="text-sm text-gray-300 mb-2">{t("register.qrInfo2")}</p>
          </div>
        )}
      </div>
    </div>
  );
}
