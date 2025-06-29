import { useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function RegisterForm() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [qrCode, setQrCode] = useState("");

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post<{ qr: string }>(
        "http://localhost:/auth/register",
        { nombre, email, password }
      );
      setQrCode(response.data.qr);
    } catch (error: any) {
      alert("Error al registrar: " + (error.response?.data?.message || "Error desconocido"));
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
        <h2 className="text-2xl font-bold">Crear una cuenta</h2>

        <form
          onSubmit={handleRegister}
          className="bg-gray-800 p-6 rounded-xl space-y-4 shadow-md"
        >
          <div>
            <label className="block text-sm font-medium mb-1 text-white">Nombre completo</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full rounded-md bg-gray-900 text-white border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">Correo electrónico</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md bg-gray-900 text-white border border-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-white">Contraseña</label>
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
            Registrarse
          </button>
        </form>

        <p className="text-sm text-gray-400">
          ¿Ya tienes una cuenta?{" "}
          <Link to="/login" className="text-indigo-400 hover:underline">
            Inicia sesión
          </Link>
        </p>

        {qrCode && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-300 mb-2">
              Escanea este código con Google Authenticator:
            </p>
            <img src={qrCode} alt="Código QR" className="mx-auto w-40 h-40" />
          </div>
        )}
      </div>
    </div>
  );
}
