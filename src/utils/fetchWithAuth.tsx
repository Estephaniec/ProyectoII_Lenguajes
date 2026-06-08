import type { NavigateFunction } from "react-router-dom";
import { API_BASE } from "./api";

 /*
 * @param url URL del recurso a solicitar
 * @param options Opciones para fetch como método, body, headers, entre otros
 * @param navigate Función de React Router para navegación
 * @returns Promise<Response> con la respuesta fetch original o reintentada después de renovación
 */

export const fetchWithAuth = async (
  url: string,
  options: RequestInit = {},
  navigate?: NavigateFunction
): Promise<Response> => {
  // 1. Obtener tokens desde localStorage
  const accessToken = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");

  // 2. Validar que existan ambos tokens, si no, redirigir a login y devolver 401
  if (!accessToken || !refreshToken) {
    console.warn("Tokens no disponibles, redirigiendo al login...");
    if (navigate) navigate("/login");
    return new Response(null, { status: 401, statusText: "No tokens" });
  }

  // 3. Función interna para realizar la petición fetch con el accessToken en Authorization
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
    // 4. Intentar la petición original con el accessToken actual
    let response = await makeFetch(accessToken);

    // 5. Si el token está expirado o inválido (401 o 403), intentar renovar el token
    if (response.status === 401 || response.status === 403) {
      console.warn("Token expirado o inválido, intentando renovar...");

      // 6. Petición para renovar el accessToken usando el refreshToken
      const refreshResponse = await fetch(`${API_BASE}/api/auth/refresh-token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken }),
      });

      // 7. Si renovación exitosa, entonces guardar nuevo accessToken y reintentar petición original
      if (refreshResponse.ok) {
        const data: { accessToken: string } = await refreshResponse.json();
        localStorage.setItem("accessToken", data.accessToken);

        response = await makeFetch(data.accessToken);
      } else {
        // 8. De lo contrario, limpiar tokens, redirigir a login y devolver 401
        console.warn("No se pudo renovar el token, limpiando sesión y redirigiendo...");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        if (navigate) navigate("/login");
        return new Response(null, { status: 401, statusText: "Refresh token inválido" });
      }
    }

    // 9. Retornar la respuesta final
    return response;
  } catch (error) {
    // 10. En caso de error inesperado, limpiar tokens, redirigir a login y devolver error 500
    console.error("Error en fetchWithAuth:", error);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    if (navigate) navigate("/login");
    return new Response(null, { status: 500, statusText: "Error inesperado" });
  }
};