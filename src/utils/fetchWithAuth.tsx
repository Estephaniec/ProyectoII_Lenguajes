import type { NavigateFunction } from "react-router-dom";

export const fetchWithAuth = async (
  url: string,
  options: RequestInit = {},
  navigate?: NavigateFunction
): Promise<Response> => {
  const accessToken = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");

  if (!accessToken || !refreshToken) {
    console.warn("Tokens no disponibles, redirigiendo al login...");
    if (navigate) navigate("/login");
    return new Response(null, { status: 401, statusText: "No tokens" });
  }

  const makeFetch = async (token: string) => {
    return fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
  };

  try {
    let response = await makeFetch(accessToken);

    if (response.status === 401 || response.status === 403) {
      console.warn("Token expirado o inválido, intentando renovar...");

      const refreshResponse = await fetch("http://localhost:3000/api/auth/refresh-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (refreshResponse.ok) {
        const data: { accessToken: string } = await refreshResponse.json();
        localStorage.setItem("accessToken", data.accessToken);

        // Reintenta la petición con el nuevo token
        response = await makeFetch(data.accessToken);
      } else {
        console.warn("No se pudo renovar el token, limpiando sesión y redirigiendo...");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        if (navigate) navigate("/login");
        return new Response(null, { status: 401, statusText: "Refresh token inválido" });
      }
    }

    return response;
  } catch (error) {
    console.error("Error en fetchWithAuth:", error);
    // limpiar tokens y redirigir en error inesperado
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    if (navigate) navigate("/login");
    return new Response(null, { status: 500, statusText: "Error inesperado" });
  }
};
