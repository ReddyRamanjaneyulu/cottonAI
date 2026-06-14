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
} from "../services/weather";

export default function Weather() {

  const [weather, setWeather] =
    useState<any>(null);

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        try {

          const data =
            await getWeatherByCoords(
              position.coords.latitude,
              position.coords.longitude
            );

          setWeather(data);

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
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading Weather...
      </div>
    );

  }

  const temp = weather.main.temp;
  const humidity = weather.main.humidity;
  const wind = weather.wind.speed;
  const clouds = weather.clouds.all;

  const sprayingSafe =
    wind < 10 &&
    humidity < 85 &&
    clouds < 90;

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="max-w-7xl mx-auto px-8 pt-32">

        <h1 className="text-6xl font-black">
          Smart Farm Weather
        </h1>

        <p className="mt-4 text-slate-400">
          Location:
          {" "}
          {weather.name}
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-10">

          <div className="bg-white/5 p-8 rounded-3xl">

            <CloudSun size={40} />

            <h2 className="text-4xl font-bold mt-4">
              {temp}°C
            </h2>

            <p className="text-slate-400">
              Temperature
            </p>

          </div>

          <div className="bg-white/5 p-8 rounded-3xl">

            <Droplets size={40} />

            <h2 className="text-4xl font-bold mt-4">
              {humidity}%
            </h2>

            <p className="text-slate-400">
              Humidity
            </p>

          </div>

          <div className="bg-white/5 p-8 rounded-3xl">

            <Wind size={40} />

            <h2 className="text-4xl font-bold mt-4">
              {wind}
            </h2>

            <p className="text-slate-400">
              Wind Speed
            </p>

          </div>

          <div className="bg-white/5 p-8 rounded-3xl">

            <CloudRain size={40} />

            <h2 className="text-4xl font-bold mt-4">
              {clouds}%
            </h2>

            <p className="text-slate-400">
              Cloud Cover
            </p>

          </div>

        </div>

        {/* Spraying Decision */}

        <div
          className={`
          mt-10
          p-8
          rounded-3xl
          ${
            sprayingSafe
              ? "bg-green-500/10 border border-green-500"
              : "bg-red-500/10 border border-red-500"
          }
          `}
        >

          <h2 className="text-3xl font-bold">

            {sprayingSafe
              ? "✅ Safe For Spraying"
              : "❌ Avoid Spraying"}

          </h2>

          <p className="mt-4 text-lg">

            {sprayingSafe
              ? "Weather conditions are suitable for pesticide spraying."
              : "High humidity, strong wind or heavy cloud cover detected."}

          </p>

        </div>

        {/* AI Farming Advice */}

        <div className="mt-10 bg-green-500/10 p-8 rounded-3xl">

          <div className="flex items-center gap-3">

            <Sprout />

            <h2 className="text-2xl font-bold">
              Cotton Farming Advice
            </h2>

          </div>

          <ul className="mt-6 space-y-3 text-lg">

            <li>
              🌱 Maintain proper irrigation.
            </li>

            <li>
              🌿 Monitor leaf diseases weekly.
            </li>

            <li>
              🐛 Check for pest infestation.
            </li>

            <li>
              💧 Avoid overwatering during humid conditions.
            </li>

            <li>
              ☀ Best spraying time:
              6 AM – 9 AM or
              5 PM – 7 PM.
            </li>

          </ul>

        </div>

      </div>

    </div>
  );
}