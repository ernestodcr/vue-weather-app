import axios from "axios"

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather/';

export const getWeather = async (city) => {
    try{
        const response = await axios.get(BASE_URL, {
            params: {
                q: city.trim(),
                appid: API_KEY,
                units: "metric",
                lang:"es",
                cnt:5
            }
        });
        return response.data

    }catch(error) {
        if (error.response?.status === 404) {
            throw new Error('La ciudad ingresada no existe.');
        }
        throw new Error('No se pudo obtener el clima. Inténtalo más tarde.')
    }
}