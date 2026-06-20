<script setup>
defineProps(["weatherInfo"])
</script>

<template>
  <div class="container-fluid px-2 my-3">
    <div class="row justify-content-center m-0 w-100">
      <div class="col-12 p-0" style="max-width: 400px; width: 100%;">
        <div class="weather-card w-100">
          
          <div class="card-header-custom d-flex align-items-center justify-content-center gap-2 w-100">
            <h2 class="city-name m-0 text-truncate">{{ weatherInfo.name }}</h2>
            <span class="country-badge flex-shrink-0">{{ weatherInfo.sys.country }}</span>
          </div>

          <div class="main-weather d-flex align-items-center justify-content-center my-3 gap-2 w-100">
            <div class="temp-display flex-shrink-0">
              <span class="temp-number">{{ Math.round(weatherInfo.main.temp) }}</span>
              <span class="temp-unit">°C</span>
            </div>
          </div>

          <p class="description text-capitalize m-0 mb-4 text-center text-truncate w-100">
            {{ weatherInfo.weather[0].description }}
          </p>

          <div class="details-grid d-flex flex-column flex-sm-row justify-content-between p-3 gap-3 gap-sm-2 w-100">
            
            <div class="detail-item d-flex align-items-center justify-content-start justify-content-sm-center gap-3">
              <div class="icon-wrapper flex-shrink-0">
                <svg xmlns="http://w3.org" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M13.5 0a.5.5 0 0 1 .5.5V15a.5.5 0 0 1-.5.5H2.5a.5.5 0 0 1-.5-.5V.5a.5.5 0 0 1 .5-.5zm-11 1v13h11V1zM4.5 4a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1z"/>
                </svg>
              </div>
              <div class="text-start">
                <span class="detail-label d-block">Humedad</span>
                <span class="detail-value">{{ weatherInfo.main.humidity }}%</span>
              </div>
            </div>

            <div class="vertical-divider d-none d-sm-block"></div>

            <div class="detail-item d-flex align-items-center justify-content-start justify-content-sm-center gap-3">
              <div class="icon-wrapper flex-shrink-0">
                <svg xmlns="http://w3.org" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 10a.5.5 0 0 0 .5-.5V3.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 3.707V9.5a.5.5 0 0 0 .5-.5"/>
                </svg>
              </div>
              <div class="text-start">
                <span class="detail-label d-block">Viento</span>
                <span class="detail-value">{{ weatherInfo.wind.speed }} m/s</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container-fluid {
  max-width: 100% !important;
  overflow-x: hidden !important;
}

.row {
  max-width: 100% !important;
}

.weather-card {
  background: var(--bg-glass, rgba(255, 255, 255, 0.5));
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-glass, rgba(255, 255, 255, 0.2));
  border-radius: 24px;
  box-shadow: 0 12px 40px 0 var(--shadow-glass, rgba(0, 0, 0, 0.05));
  padding: 20px;
  color: var(--color-text-dark, #2c3e50);
  animation: fadeIn 0.5s ease-out;
  box-sizing: border-box;
  overflow: hidden;
  max-width: 100% !important;
}

.city-name {
  font-size: clamp(1.1rem, 4vw, 1.6rem);
  font-weight: 700;
  letter-spacing: -0.5px;
}

.country-badge {
  background: var(--color-primary, #0d6efd);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 8px;
  text-transform: uppercase;
}

.temp-display {
  display: flex;
  align-items: flex-start;
}

.temp-number {
  font-size: clamp(2.5rem, 10vw, 4rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -2px;
}

.temp-unit {
  font-size: clamp(1.1rem, 4vw, 1.5rem);
  font-weight: 600;
  margin-top: 4px;
  color: var(--color-primary, #0d6efd);
}

.description {
  font-size: 0.95rem;
  font-weight: 500;
  opacity: 0.85;
}

.details-grid {
  background: rgba(0, 0, 0, 0.03);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.detail-item {
  flex: 1;
}

.icon-wrapper {
  color: var(--color-primary, #0d6efd);
  background: rgba(13, 110, 253, 0.08);
  padding: 10px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-label {
  font-size: 0.65rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  opacity: 0.6;
}

.detail-value {
  font-size: 0.9rem;
  font-weight: 700;
}

.vertical-divider {
  width: 1px;
  background: rgba(0, 0, 0, 0.08);
  margin: 0 8px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
