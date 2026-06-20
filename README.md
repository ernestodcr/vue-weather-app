# 🌤️ Weather App - Consulta del Clima en Tiempo Real

Aplicación web modular y responsiva construida con **Vue 3** y **Bootstrap 5** que permite consultar las condiciones meteorológicas en tiempo real de cualquier ciudad del mundo consumiendo la API externa de **OpenWeatherMap**.

El proyecto ha sido desarrollado siguiendo buenas prácticas de arquitectura frontend, aislando por completo la lógica de negocio de la capa de presentación mediante el uso de composables y servicios especializados.

---

## 🚀 Características Clave

- **Consumo de API Asíncrono**: Integración con OpenWeatherMap usando `Axios` con manejo de estados de carga (`loading`) y control de errores semánticos (ej: Ciudad no encontrada).
- **Diseño Glassmorphism**: Interfaz moderna y minimalista con efectos translúcidos usando estilos CSS puros acoplados a variables globales (`Custom Properties`).
- **Arquitectura Limpia**: Desacoplamiento total del código separando los componentes visuales (`CityCard`, `InputSearchCity`) de la lógica reactiva (`useWeather.js`).
- **Diseño 100% Responsivo**: Layout totalmente adaptable optimizado mediante el sistema de rejillas de `Bootstrap 5` para una visualización perfecta en Móviles, Tablets y PC.

---

## 🛠️ Tecnologías y Herramientas Utilizadas

- **Core**: Vue 3 (Composition API - `<script setup>`), JavaScript
- **Estilos y Maquetación**: Bootstrap 5, CSS3 Variables nativas (Mobile-First)
- **Cliente HTTP**: Axios
- **Entorno de Desarrollo**: Vite, npm
- **Control de Versiones**: Git & GitHub

---

## 📂 Arquitectura del Proyecto

```text
src/
├── components/
│   ├── CityCard.vue          # Renderizado responsivo de la información meteorológica
│   └── InputSearchCity.vue   # Formulario de búsqueda con validaciones y estilos integrados
├── composables/
│   └── useWeather.js         # Estado reactivo global y orquestación lógica del negocio
├── services/
│   └── weatherServices.js    # Capa de infraestructura e interacción con la API externa
├── App.vue                   # Componente raíz orquestador
├── main.js                   # Inicialización de la aplicación
└── style.css                 # Centralización de paletas de color y variables globales
```

---

## 🔧 Instalación y Despliegue Local

Sigue estos pasos para arrancar el proyecto en tu entorno local:

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com
   ```

2. **Acceder a la carpeta del proyecto:**
   ```bash
   git checkout vue-weather-app
   ```

3. **Instalar las dependencias de npm:**
   ```bash
   npm install
   ```

4. **Configurar las variables de entorno:**
   Crea un archivo `.env` en la raíz del proyecto y añade tu clave privada de OpenWeatherMap:
   ```env
   VITE_WEATHER_API_KEY=tu_api_key_aqui
   ```

5. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
