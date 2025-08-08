import React, { useState } from "react";

const WeatherInfo = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  // Place your OpenWeatherMap API Key here
  const WEATHER_API_KEY = "YOUR_API_KEY_HERE"; // <-- Replace with your actual key

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const city = "Hyderabad"; // You can make this dynamic later
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
      );
      const data = await res.json();
      setWeather({
        temp: data.main.temp,
        condition: data.weather[0].description,
        humidity: data.main.humidity,
      });
    } catch (error) {
      console.error("Error fetching weather:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => {
    setIsLightMode(!isLightMode);
  };

  return (
    <div
      className={`p-4 rounded-lg shadow-md transition-all duration-300 ${
        isLightMode ? "bg-white text-black" : "bg-gray-900 text-white"
      }`}
    >
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-semibold">Weather Info</h2>
        <div className="flex gap-2">
          <button
            onClick={fetchWeather}
            className={`px-3 py-1 rounded ${
              isLightMode ? "bg-gray-200 text-black" : "bg-blue-500 text-white"
            } hover:opacity-80`}
          >
            Info
          </button>
          <button
            onClick={toggleTheme}
            className={`px-3 py-1 rounded ${
              isLightMode ? "bg-yellow-400 text-black" : "bg-gray-700 text-white"
            } hover:opacity-80`}
          >
            {isLightMode ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </div>

      {loading && <p>Loading weather...</p>}

      {weather && (
        <div className="mt-3">
          <p>🌡 Temperature: {weather.temp}°C</p>
          <p>☁ Condition: {weather.condition}</p>
          <p>💧 Humidity: {weather.humidity}%</p>
        </div>
      )}
    </div>
  );
};

export default WeatherInfo;
