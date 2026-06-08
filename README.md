# Proyecto II - Lenguajes

Este proyecto es una aplicación web de reservación de vuelos con autenticación, búsqueda de vuelos y un historial de compras.

## Tecnologías usadas

- `React` + `TypeScript` para la interfaz de usuario.
- `Vite` para el empaquetado y el servidor de desarrollo.
- `Tailwind CSS` para estilos rápidos y responsivos.
- `i18next` para internacionalización con soporte en español e inglés.
- `ESLint` para análisis de código y buenas prácticas.
- `Express` en `backend/` para crear la API REST.
- `MongoDB` o cualquier base de datos compatible con Mongoose como persistencia de usuarios, vuelos y compras.
- `jsonwebtoken` para protección de rutas y autenticación.

## Qué hace el proyecto

La aplicación permite:

- registrar usuarios y autenticarse.
- iniciar sesión y mantener sesión con token JWT.
- buscar vuelos disponibles con origen, destino, fechas y pasajeros.
- seleccionar y comprar un vuelo.
- ver el historial de compras del usuario.
- soportar múltiples idiomas a través de la interfaz.

## Estructura principal

- `src/`: código del frontend de React.
- `backend/`: código del servidor Express.
- `public/`: recursos estáticos e internacionalización.
- `src/components/`: componentes de UI como formularios, tarjetas y modal de compra.
- `src/pages/`: vistas principales de la aplicación.
- `src/utils/`: utilidades para peticiones y mapas de datos.

## Cómo ejecutar el proyecto

1. Instalar dependencias en el frontend:

```bash
npm install
```

2. Ejecutar el frontend:

```bash
npm run dev
```

3. Abrir otra terminal y entrar al backend:

```bash
cd backend
npm install
npm start
```

4. Visitar la aplicación en el navegador:

```bash
http://localhost:5173
```

> Nota: Asegúrate de tener configurada la conexión a la base de datos en `backend/db/config.js` antes de iniciar el backend.

## Cómo usar

- Regístrate con un nuevo usuario.
- Inicia sesión con tus credenciales.
- Busca vuelos usando los campos disponibles.
- Selecciona un vuelo y completa la compra.
- Revisa el historial de compras en la sección correspondiente.

## Recomendaciones

- Configurar variables de entorno para la conexión a la base de datos y la clave JWT.
- Si usas MongoDB local, asegúrate de que el servicio esté corriendo antes de iniciar el backend.
