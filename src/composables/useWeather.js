import { ref } from 'vue';
import { getWeather } from '../services/weatherServices';


export function useWeather() {
    const receiveCity = ref("");
    const weatherData = ref(null);
    const loading = ref(false);
    const errorMessage = ref("");

    const seeCity = async (valor) => {
        receiveCity.value = valor
        loading.value=true
        errorMessage.value=""
        weatherData.value=null

        if (receiveCity.value) {
            try{
                const data = await getWeather(valor)
                weatherData.value = data
            }catch(error){
                errorMessage.value = error.message
            }finally{
                loading.value = false
            }
        }
    }
    return {
        receiveCity,
        weatherData,
        loading,
        errorMessage,
        seeCity
    }
}
