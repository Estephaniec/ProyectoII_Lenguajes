import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Index() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      // Si está autenticado, redirige al dashboard
      navigate("/home");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
      <h1 className="text-4xl font-bold mb-4">Bienvenido a AeroStar</h1>
      <p className="mb-8 text-center max-w-xl">
        Explora y compra vuelos fácilmente con tu cuenta. Gestiona tus compras y
        accede a tu historial en un solo lugar.
      </p>

      <div className="space-x-4">
        <Link
          to="/login"
          className="px-6 py-3 bg-indigo-600 rounded-md hover:bg-indigo-700 transition"
        >
          Iniciar sesión
        </Link>
        <Link
          to="/register"
          className="px-6 py-3 border border-indigo-600 rounded-md hover:bg-indigo-700 hover:text-white transition"
        >
          Regístrate
        </Link>
      </div>
    </div>
  );
}
