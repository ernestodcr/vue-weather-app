<script setup>
import InputSearchCity from './components/InputSearchCity.vue';
import CityCard from './components/CityCard.vue';
import { useWeather } from './composables/useWeather.js';

const { receiveCity, weatherData, loading, errorMessage, seeCity } = useWeather()
</script>

<template>
  <div class="app-layout d-flex flex-column min-vh-100 justify-content-center py-5">
    
    <header class="text-center mb-4">
      <h1 class="app-title m-0">Weather App</h1>
      <p class="app-subtitle m-0 mt-1">Consulta el clima en tiempo real</p>
    </header>

    <section class="container-content">
      
      <InputSearchCity @show-city="seeCity" />

      <div class="feedback-container text-center mt-3">
        
        <div v-if="!receiveCity" class="alert-info-custom">
          <p class="m-0">Escribe el nombre de una ciudad para comenzar</p>
        </div>

        <div v-if="loading" class="loading-wrapper d-flex flex-column align-items-center justify-content-center py-4">
          <div class="spinner-border text-primary-custom" role="status">
            <span class="visually-hidden">Cargando...</span>
          </div>
          <span class="loading-text mt-2">Buscando datos meteorológicos...</span>
        </div>

        <div v-if="errorMessage && !loading" class="alert-error-custom animate-shake">
          <svg xmlns="http://w3.org" width="16" height="16" fill="currentColor" class="bi bi-exclamation-triangle-fill me-2" viewBox="0 0 16 16">
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
          </svg>
          <span>{{ errorMessage }}</span>
        </div>

      </div>

      <CityCard
        v-if="weatherData && !loading"
        :weatherInfo="weatherData" 
      />

    </section>
  </div>
</template>

<style scoped>
.app-layout {
  width: 100%;
  box-sizing: border-box;
}

.app-title {
  font-size: 2.5rem;
  font-weight: 800;
  letter-spacing: -1px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.app-subtitle {
  font-size: 1rem;
  color: var(--color-text-dark);
  opacity: 0.6;
  font-weight: 500;
}

.container-content {
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
}

.feedback-container {
  padding: 0 16px;
}

.alert-info-custom {
  font-size: 0.9rem;
  color: var(--color-text-dark);
  opacity: 0.5;
  font-weight: 500;
}

.loading-text {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-primary);
}

.text-primary-custom {
  color: var(--color-primary);
}

.alert-error-custom {
  background: rgba(220, 53, 69, 0.1);
  border: 1px solid rgba(220, 53, 69, 0.2);
  color: #dc3545;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 0.9rem;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}

.animate-shake {
  animation: shake 0.3s ease-in-out;
}
</style>
