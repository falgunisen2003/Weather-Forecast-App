import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastDashboard from './components/ForecastDashboard';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock API Fetch Engine (Real OpenWeatherMap API mapping ready)
  const fetchWeatherData = (cityName) => {
    setLoading(true);
    setError('');
    
    // Simulating API call response framework
    setTimeout(() => {
      const formattedInput = cityName.toLowerCase();
      
      if (formattedInput === 'error') {
        setError('City not found. Please verify location parameters.');
        setWeatherData(null);
        setForecastData([]);
        setLoading(false);
        return;
      }

      // Dynamic data structures based on input
      const mockCurrent = {
        name: cityName.charAt(0).toUpperCase() + cityName.slice(1),
        temp: Math.floor(Math.random() * (36 - 22) + 22),
        condition: ['sunny', 'cloudy', 'rainy', 'thunderstorm'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * (90 - 50) + 50),
        windSpeed: (Math.random() * 20 + 5).toFixed(1),
        high: 38,
        low: 21,
        icon: '⛅'
      };

      if (mockCurrent.condition === 'sunny') mockCurrent.icon = '☀️';
      if (mockCurrent.condition === 'rainy') mockCurrent.icon = '🌧️';
      if (mockCurrent.condition === 'thunderstorm') mockCurrent.icon = '⛈️';

      const mockForecast = [
        { day: 'Mon', temp: 31, condition: 'sunny', icon: '☀️' },
        { day: 'Tue', temp: 29, condition: 'cloudy', icon: '☁️' },
        { day: 'Wed', temp: 27, condition: 'rainy', icon: '🌧️' },
        { day: 'Thu', temp: 32, condition: 'sunny', icon: '☀️' },
        { day: 'Fri', temp: 28, condition: 'thunderstorm', icon: '⛈️' }
      ];

      setWeatherData(mockCurrent);
      setForecastData(mockForecast);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-gray-200">
      <header className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-teal-400 to-cyan-400 tracking-tight">
          Nimbus Forecast App
        </h1>
        <p className="text-gray-400 text-sm mt-2 font-light">
          Real-time weather query analytics and multi-day meteorological indicators.
        </p>
      </header>

      <main className="w-full max-w-4xl px-4 flex-1 flex flex-col justify-start pt-4">
        <SearchBar onSearch={fetchWeatherData} />

        {loading && (
          <div className="flex flex-col items-center justify-center my-12 space-y-3">
            <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xs text-gray-500 tracking-wider font-mono">RETRIEVING METEOROLOGICAL DATA...</p>
          </div>
        )}

        {error && (
          <div className="w-full max-w-md mx-auto bg-rose-950/30 border border-rose-800/50 p-4 rounded-xl text-center text-rose-400 text-sm font-medium mb-6">
            ⚠️ {error}
          </div>
        )}

        {!loading && !error && (
          <>
            <WeatherCard data={weatherData} />
            <ForecastDashboard forecastData={forecastData} />
          </>
        )}
      </main>

      <footer className="text-xs text-gray-600 pt-12 pb-2">
        &copy; {new Date().getFullYear()} Nimbus Hub. Powered by React 19 & Tailwind CSS.
      </footer>
    </div>
  );
}

export default App;