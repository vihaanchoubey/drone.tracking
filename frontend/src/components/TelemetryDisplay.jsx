import React, { useEffect, useState } from 'react';

export default function TelemetryDisplay({ telemetryData }) {
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    if (telemetryData) {
      setLatest(telemetryData);
    }
  }, [telemetryData]);

  if (!latest) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <p className="text-gray-500">No telemetry data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-xl font-bold mb-4">Live Telemetry</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded">
          <p className="text-gray-600 text-sm">Altitude</p>
          <p className="text-2xl font-bold text-blue-600">
            {latest.location?.altitude?.toFixed(1) || 'N/A'} m
          </p>
        </div>
        <div className="bg-green-50 p-4 rounded">
          <p className="text-gray-600 text-sm">Speed</p>
          <p className="text-2xl font-bold text-green-600">
            {latest.speed?.toFixed(1) || 'N/A'} m/s
          </p>
        </div>
        <div className="bg-red-50 p-4 rounded">
          <p className="text-gray-600 text-sm">Battery</p>
          <p className="text-2xl font-bold text-red-600">
            {latest.battery?.percentage || 'N/A'}%
          </p>
        </div>
        <div className="bg-yellow-50 p-4 rounded">
          <p className="text-gray-600 text-sm">Satellites</p>
          <p className="text-2xl font-bold text-yellow-600">
            {latest.satellites || 'N/A'}
          </p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="text-sm">
          <p className="text-gray-600">Heading</p>
          <p className="text-lg font-semibold">{latest.heading?.toFixed(1) || 'N/A'}°</p>
        </div>
        <div className="text-sm">
          <p className="text-gray-600">Temperature</p>
          <p className="text-lg font-semibold">{latest.temperature?.toFixed(1) || 'N/A'}°C</p>
        </div>
        <div className="text-sm">
          <p className="text-gray-600">Status</p>
          <p className="text-lg font-semibold capitalize">{latest.status || 'N/A'}</p>
        </div>
      </div>
    </div>
  );
}
