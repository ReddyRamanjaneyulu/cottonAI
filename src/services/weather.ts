import axios from "axios";

const API_KEY =
  import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function getWeatherByCoords(
  lat: number,
  lon: number
) {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );

  return response.data;
}

export async function getWeatherForecast(
  lat: number,
  lon: number
) {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  );

  return response.data;
}