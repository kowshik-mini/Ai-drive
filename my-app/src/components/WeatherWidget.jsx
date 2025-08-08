// Components/WeatherWidget.jsx
const WeatherWidget = () => {
  const [weather, setWeather] = useState({
    temp: 28,
    condition: "Sunny",
    humidity: 65
  });

  return (
    <div className="weather-widget">
      <h2>⛅ Current Weather</h2>
      <div className="weather-data">
        <div className="temp">{weather.temp}°C</div>
        <div className="condition">{weather.condition}</div>
        <div className="humidity">Humidity: {weather.humidity}%</div>
      </div>
    </div>
  );
};