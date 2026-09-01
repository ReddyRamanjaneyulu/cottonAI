import Navbar from "../components/Navbar";

import { useEffect, useState } from "react";
import {
  CloudSun,
  Droplets,
  Wind,
  CloudRain,
  Sprout,
} from "lucide-react";

import {
  getWeatherByCoords,
  getWeatherForecast,
} from "../services/weather";

export default function Weather() {
  const [weather, setWeather] = useState<any>(
    null
  );
  const [forecast, setForecast] = useState<
    any[]
  >([]);
  useEffect(() => {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      try {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const current =
          await getWeatherByCoords(lat, lon);

        const forecastData =
          await getWeatherForecast(lat, lon);

        setWeather(current);

        setForecast(
          forecastData.list.filter(
            (_: any, index: number) =>
              index % 8 === 0
          )
        );
      } catch (error) {
        console.error(error);
      }
    },
    (error) => {
      console.error(error);
    }
  );
}, []);

  if (!weather) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center">
        <h1 className="text-3xl font-bold text-green-700">
          Loading Weather...
        </h1>
      </div>
    );
  }

  const temp = weather.main.temp;
  const humidity = weather.main.humidity;
  const wind = weather.wind.speed;
  const clouds = weather.clouds.all;

  const condition =
    weather.weather?.[0]?.main || "Clear";

  const sprayingSafe =
    wind < 10 &&
    humidity < 85 &&
    clouds < 90;

    const diseaseRisk =
  humidity > 80
    ? "High"
    : humidity > 60
    ? "Medium"
    : "Low";

    const rainChance =
  clouds > 70 || humidity > 80;

const irrigationAdvice =
  rainChance
    ? "Rain likely. Reduce irrigation today."
    : "No significant rain expected. Maintain normal irrigation.";


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-32">

        {/* Header */}
        <div className="text-center mb-12">

          <h1 className="text-6xl font-black text-slate-900">
            Smart Farm Weather
          </h1>

          <p className="mt-4 text-slate-500 text-xl">
            Real-time weather insights for cotton farmers
          </p>

          <p className="mt-4 text-slate-600">
            📍 {weather.name}
          </p>

          <div className="mt-4">
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
              {condition}
            </span>
          </div>

        </div>

        {/* Weather Cards */}
        <div className="grid md:grid-cols-4 gap-6">

          <div
            className="
            bg-white
            p-8
            rounded-[32px]
            shadow-xl
            border
            border-green-100
            "
          >
            <CloudSun
              size={42}
              className="text-yellow-500"
            />

            <h2 className="text-4xl font-bold mt-4 text-slate-900">
              {temp}°C
            </h2>

            <p className="text-slate-500 mt-2">
              Temperature
            </p>
          </div>

          <div
            className="
            bg-white
            p-8
            rounded-[32px]
            shadow-xl
            border
            border-green-100
            "
          >
            <Droplets
              size={42}
              className="text-blue-500"
            />

            <h2 className="text-4xl font-bold mt-4 text-slate-900">
              {humidity}%
            </h2>

            <p className="text-slate-500 mt-2">
              Humidity
            </p>
          </div>

          <div
            className="
            bg-white
            p-8
            rounded-[32px]
            shadow-xl
            border
            border-green-100
            "
          >
            <Wind
              size={42}
              className="text-sky-500"
            />

            <h2 className="text-4xl font-bold mt-4 text-slate-900">
              {wind}
            </h2>

            <p className="text-slate-500 mt-2">
              Wind Speed
            </p>
          </div>

          <div
            className="
            bg-white
            p-8
            rounded-[32px]
            shadow-xl
            border
            border-green-100
            "
          >
            <CloudRain
              size={42}
              className="text-indigo-500"
            />

            <h2 className="text-4xl font-bold mt-4 text-slate-900">
              {clouds}%
            </h2>

            <p className="text-slate-500 mt-2">
              Cloud Cover
            </p>
          </div>

        </div>

        {/* Spraying Decision */}
        <div
          className={`
          mt-10
          p-8
          rounded-[32px]
          shadow-xl
          ${
            sprayingSafe
              ? "bg-green-50 border border-green-200"
              : "bg-red-50 border border-red-200"
          }
          `}
        >
          <h2
            className={`text-3xl font-bold ${
              sprayingSafe
                ? "text-green-700"
                : "text-red-700"
            }`}
          >
            {sprayingSafe
              ? "✅ Safe For Spraying"
              : "❌ Avoid Spraying"}
          </h2>

          <p className="mt-4 text-lg text-slate-700">
            {sprayingSafe
              ? "Weather conditions are suitable for pesticide spraying."
              : "High humidity, strong wind or heavy cloud cover detected."}
          </p>
        </div>

        {/* 5 Day Forecast */}

<div className="mt-10">

  <h2 className="text-3xl font-black text-slate-900 mb-6">
    5-Day Forecast
  </h2>

  <div className="grid md:grid-cols-5 gap-4">

    {forecast.map(
      (day: any, index: number) => (

        <div
          key={index}
          className="
          bg-white
          p-5
          rounded-3xl
          shadow-lg
          border
          border-green-100
          text-center
          "
        >

          <CloudSun
            className="
            mx-auto
            text-yellow-500
            "
            size={36}
          />

          <p className="mt-3 font-semibold">
            {new Date(
              day.dt_txt
            ).toLocaleDateString(
              "en-US",
              {
                weekday: "short",
              }
            )}
          </p>

          <h3 className="text-2xl font-bold mt-2">
            {Math.round(
              day.main.temp
            )}°C
          </h3>

          <p className="text-slate-500 mt-1">
            {day.weather[0].main}
          </p>

        </div>

      )
    )}

  </div>

</div>
{/* Disease Risk */}

<div
  className="
  mt-10
  bg-white
  p-8
  rounded-[32px]
  shadow-xl
  border
  border-green-100
  "
>

  <h2 className="text-3xl font-black text-slate-900">
    Disease Risk Analysis
  </h2>

  <div className="mt-6">

    <div className="flex justify-between mb-2">
      <span>Risk Level</span>
      <span>{diseaseRisk}</span>
    </div>

    <div className="w-full bg-slate-200 rounded-full h-5">

      <div
        className={`h-5 rounded-full ${
          diseaseRisk === "High"
            ? "bg-red-500 w-full"
            : diseaseRisk === "Medium"
            ? "bg-yellow-500 w-2/3"
            : "bg-green-500 w-1/3"
        }`}
      />

    </div>

    <p className="mt-4 text-slate-600">

      {diseaseRisk === "High" &&
        "High humidity may increase fungal disease risk."}

      {diseaseRisk === "Medium" &&
        "Moderate disease risk detected. Monitor crops regularly."}

      {diseaseRisk === "Low" &&
        "Low disease risk. Maintain good farming practices."}
    </p>

  </div>

</div>

{/* Irrigation Recommendation */}

<div
  className="
  mt-10
  bg-white
  p-8
  rounded-[32px]
  shadow-xl
  border
  border-green-100
  "
>

  <h2 className="text-3xl font-black text-slate-900">
    Irrigation Recommendation
  </h2>

  <div
    className={`
    mt-6
    p-6
    rounded-2xl
    ${
      rainChance
        ? "bg-blue-50 border border-blue-200"
        : "bg-green-50 border border-green-200"
    }
    `}
  >

    <h3
      className={`text-xl font-bold ${
        rainChance
          ? "text-blue-700"
          : "text-green-700"
      }`}
    >
      {rainChance
        ? "🌧 Rain Expected"
        : "☀ Dry Conditions"}
    </h3>

    <p className="mt-3 text-slate-700">
      {irrigationAdvice}
    </p>

  </div>

</div>

        {/* Smart Recommendation */}
        <div
          className="
          mt-10
          bg-white
          p-8
          rounded-[32px]
          shadow-xl
          border
          border-green-100
          "
        >
          <h2 className="text-3xl font-black text-green-700">
            Recommended Activity Today
          </h2>

          <div className="mt-6 space-y-4">

            {humidity > 80 && (
              <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                ⚠ High humidity detected. Monitor fungal diseases.
              </div>
            )}

            {temp > 35 && (
              <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
                ☀ High temperature. Ensure proper irrigation.
              </div>
            )}

            {wind < 10 && (
              <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                ✅ Good day for pesticide spraying.
              </div>
            )}

            {clouds > 70 && (
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                ☁ Rain may occur. Avoid fertilizer application.
              </div>
            )}

          </div>
        </div>

        {/* Farming Advice */}
        <div
          className="
          mt-10
          bg-white
          p-8
          rounded-[32px]
          shadow-xl
          border
          border-green-100
          "
        >
          <div className="flex items-center gap-3">

            <Sprout className="text-green-600" />

            <h2 className="text-2xl font-bold text-slate-900">
              Cotton Farming Advice
            </h2>

          </div>

          <ul className="mt-6 space-y-4 text-lg text-slate-700">

            <li>🌱 Maintain proper irrigation.</li>

            <li>🌿 Monitor leaf diseases weekly.</li>

            <li>🐛 Check for pest infestation.</li>

            <li>💧 Avoid overwatering during humid conditions.</li>

            <li>
              ☀ Best spraying time:
              {" "}
              6 AM – 9 AM or 5 PM – 7 PM.
            </li>

          </ul>
        </div>

      </div>
    </div>
  );
}