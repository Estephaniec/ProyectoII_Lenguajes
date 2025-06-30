import type { NavigateFunction } from "react-router-dom";

export const fetchWithAuth = async (
  url: string,
  options: RequestInit = {},
  navigate?: NavigateFunction
): Promise<Response> => {
  const accessToken = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");

  let response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });

  if (response.status === 401 || response.status === 403) {
    console.warn("Token expirado, intentando renovar...");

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

      response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${data.accessToken}`,
          "Content-Type": "application/json",
        },
      });
    } else {
      console.warn("No se pudo renovar el token, redirigiendo al login...");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      if (navigate) navigate("/login");
    }
  }

  return response;
};
