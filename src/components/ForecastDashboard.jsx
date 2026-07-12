import React from 'react';

const ForecastDashboard = ({ forecastData }) => {
  if (!forecastData || forecastData.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-8 bg-gray-900/40 backdrop-blur-md p-6 rounded-2xl border border-gray-800/80 shadow-2xl">
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4 border-b border-gray-800 pb-2">
        5-Day Extended Forecast
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {forecastData.map((day, index) => (
          <div 
            key={index} 
            className="flex flex-col items-center bg-gray-800/20 p-4 rounded-xl border border-gray-800/50 text-center transition hover:bg-gray-800/40"
          >
            <span className="text-xs font-medium text-gray-400">{day.day}</span>
            <span className="text-3xl my-2">{day.icon}</span>
            <span className="font-mono font-bold text-white text-base">{day.temp}°C</span>
            <span className="text-[11px] text-gray-500 mt-1 truncate max-w-full capitalize">{day.condition}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastDashboard;