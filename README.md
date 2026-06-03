# CineReseñas 🎬

Plataforma web de reseñas y recomendaciones de películas.  
Desarrollada con **React + Vite** y la **OMDb API**.

## Tecnologías
- React 18
- React Router v6
- Vite
- OMDb API
- localStorage (para guardar reseñas)

## Instalación y ejecución local

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en modo desarrollo
npm run dev

# 3. Abrir en el navegador
http://localhost:5173
```

## Estructura del proyecto

```
src/
  components/
    Navbar.jsx / Navbar.css       ← Barra de navegación
    MovieCard.jsx / MovieCard.css ← Tarjeta de película
    ReviewForm.jsx / ReviewForm.css ← Formulario de reseña
    StarRating.jsx / StarRating.css ← Componente de estrellas
  pages/
    Home.jsx / Home.css           ← Página de inicio y búsqueda
    MovieDetail.jsx / MovieDetail.css ← Detalle de película
    Reviews.jsx / Reviews.css     ← Todas las reseñas
  services/
    omdbService.js                ← Llamadas a la OMDb API
    reviewsService.js             ← Manejo de reseñas en localStorage
  App.jsx                         ← Enrutador principal
  main.jsx                        ← Punto de entrada
  index.css                       ← Estilos globales y variables
```

## Deploy en Vercel

1. Subir el proyecto a GitHub
2. Importar el repositorio en [vercel.com](https://vercel.com)
3. Vercel detecta Vite automáticamente
4. Click en **Deploy**

## Funcionalidades

- Búsqueda de películas por nombre (OMDb API)
- Visualización de 10 películas populares en el inicio
- Detalle completo de cada película (póster, sinopsis, director, reparto, rating IMDb)
- Formulario de reseñas con calificación de 1 a 5 estrellas
- Las reseñas se guardan en localStorage
- Página de reseñas recientes con enlace a cada película
- Diseño responsivo inspirado en Letterboxd
