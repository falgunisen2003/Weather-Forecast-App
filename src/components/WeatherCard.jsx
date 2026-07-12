import React from 'react';

const WeatherCard = ({ data }) => {
  if (!data) return null;

  const { name, temp, condition, humidity, windSpeed, icon, high, low } = data;

  return (
    <div className="w-full max-w-md mx-auto bg-gray-900/50 backdrop-blur-md p-6 rounded-2xl border border-gray-800 shadow-xl text-center transform transition duration-500 hover:scale-105">
      <h2 className="text-sm font-semibold tracking-widest text-teal-400 uppercase mb-1">Current Weather</h2>
      <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
      
      {/* Weather Icon & Main Temperature */}
      <div className="flex flex-col items-center my-4">
        <span className="text-6xl mb-2">{icon}</span>
        <div className="text-5xl font-extrabold text-white tracking-tight font-mono">
          {temp}°C
        </div>
        <span className="text-gray-400 font-medium text-sm mt-1 capitalize">{condition}</span>
      </div>

      {/* Dynamic Grid Metrics */}
      <div className="grid grid-cols-2 gap-4 mt-6 border-t border-gray-800/80 pt-4 text-sm">
        <div className="bg-gray-800/30 p-3 rounded-xl border border-gray-800/40">
          <span className="block text-gray-500 font-medium mb-1">Humidity</span>
          <span className="font-mono text-white font-bold text-base">{humidity}%</span>
        </div>
        <div className="bg-gray-800/30 p-3 rounded-xl border border-gray-800/40">
          <span className="block text-gray-500 font-medium mb-1">Wind Speed</span>
          <span className="font-mono text-white font-bold text-base">{windSpeed} km/h</span>
        </div>
        <div className="bg-gray-800/30 p-3 rounded-xl border border-gray-800/40 col-span-2 flex justify-around items-center">
          <div>
            <span className="text-gray-500 text-xs mr-1">High:</span>
            <span className="font-mono text-rose-400 font-semibold">{high}°C</span>
          </div>
          <div className="h-4 w-px bg-gray-800"></div>
          <div>
            <span className="text-gray-500 text-xs mr-1">Low:</span>
            <span className="font-mono text-cyan-400 font-semibold">{low}°C</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;