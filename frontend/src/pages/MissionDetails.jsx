import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { missionService, telemetryService } from '../services/api';
import io from 'socket.io-client';
import MissionMap from '../components/MissionMap';
import TelemetryDisplay from '../components/TelemetryDisplay';

const socket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000');

export default function MissionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mission, setMission] = useState(null);
  const [telemetry, setTelemetry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMissionDetails = async () => {
      try {
        const missionResponse = await missionService.getById(id);
        setMission(missionResponse.data);

        const telemetryResponse = await telemetryService.getMissionTelemetry(id);
        if (telemetryResponse.data.length > 0) {
          setTelemetry(telemetryResponse.data[0]);
        }
      } catch (err) {
        setError('Failed to load mission details');
      } finally {
        setLoading(false);
      }
    };

    fetchMissionDetails();

    // Listen for real-time telemetry updates
    socket.on('telemetry_data', (data) => {
      if (data.missionId === id) {
        setTelemetry(data);
      }
    });

    return () => {
      socket.off('telemetry_data');
    };
  }, [id]);

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>;
  }

  if (error) {
    return <div className="max-w-7xl mx-auto px-4 py-8 text-red-600">{error}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/')}
        className="mb-4 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
      >
        ← Back to Dashboard
      </button>

      <h1 className="text-4xl font-bold mb-8">{mission?.title}</h1>

      {mission?.description && (
        <p className="text-gray-600 mb-8">{mission.description}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-bold mb-4">Mission Info</h3>
          <div className="space-y-2">
            <p><span className="font-semibold">Status:</span> {mission?.status}</p>
            <p><span className="font-semibold">Drone:</span> {mission?.drone?.model}</p>
            <p><span className="font-semibold">Waypoints:</span> {mission?.waypoints?.length || 0}</p>
            <p><span className="font-semibold">Created:</span> {new Date(mission?.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <MissionMap waypoints={mission?.waypoints} droneLocation={telemetry?.location} />
      </div>

      <TelemetryDisplay telemetryData={telemetry} />
    </div>
  );
}
