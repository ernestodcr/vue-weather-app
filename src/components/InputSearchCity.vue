<script setup>
import { ref } from 'vue';

const formCity = ref("")

const emit = defineEmits(["show-city"])

const submitFormCity = () => {
    if (!formCity.value) return; 
    emit("show-city", formCity.value)
    formCity.value = ""
}
</script>

<template>
  <div class="container-search">
    <form @submit.prevent="submitFormCity" class="search-form">
      
      <div class="input-group-custom">
        <span class="search-icon">
          <svg xmlns="http://w3.org" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
          </svg>
        </span>
        
        <input
          type="text"
          v-model.trim="formCity"
          placeholder="Escribe una ciudad. Ej: Palencia" 
          class="form-control-custom"
        />
      </div>

      <button type="submit" class="btn-primary-custom">
        Buscar
      </button>
    </form>
  </div>
</template>

<style scoped>
.container-search {
  width: 100%;
  max-width: 480px; 
  margin: 0 auto;
  padding: 0 16px;
  box-sizing: border-box;
}

.search-form {
  display: flex;
  align-items: center;
  padding: 8px;
  background: var(--bg-glass);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--border-glass);
  border-radius: 16px;
  box-shadow: 0 8px 32px 0 var(--shadow-glass);
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.search-form:focus-within {
  border-color: var(--color-primary);
  box-shadow: 0 8px 32px 0 rgba(13, 110, 253, 0.15);
}

.input-group-custom {
  position: relative;
  flex-grow: 1;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-icon);
  pointer-events: none; 
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
}

.search-form:focus-within .search-icon {
  color: var(--color-primary);
}

.form-control-custom {
  width: 100%;
  background: transparent;
  border: none;
  color: var(--color-text-dark);
  font-size: 1rem;
  padding: 12px 12px 12px 44px; 
  box-sizing: border-box;
}

.form-control-custom:focus {
  outline: none;
}

.btn-primary-custom {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
  border: none;
  color: var(--color-text-light);
  font-weight: 500;
  padding: 10px 20px;
  border-radius: 12px;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 4px 15px rgba(13, 110, 253, 0.2);
  transition: all 0.2s ease;
  margin-left: 8px;
}

.btn-primary-custom:hover {
  background: linear-gradient(135deg, var(--color-primary-hover), var(--color-primary-active));
  transform: translateY(-1px);
}

.btn-primary-custom:active {
  transform: scale(0.96);
}
</style>
