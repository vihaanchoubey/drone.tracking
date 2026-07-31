import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function MissionMap({ waypoints, droneLocation, noFlyZones }) {
  const [center, setCenter] = useState([19.076, 72.8777]);

  useEffect(() => {
    if (waypoints && waypoints.length > 0) {
      setCenter([waypoints[0].latitude, waypoints[0].longitude]);
    }
  }, [waypoints]);

  const waypointCoordinates = useMemo(() => waypoints?.map((wp) => [wp.latitude, wp.longitude]) || [], [waypoints]);

  const droneMarkerIcon = L.icon({
    iconUrl: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%2306d6a0"><path d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4z"/></svg>',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });

  const waypointIcon = L.divIcon({
    html: '<div style="background:#4cc9f0;border:2px solid white;border-radius:999px;width:12px;height:12px"></div>',
    className: '',
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });

  return (
    <div className="w-full h-[420px] overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
      <MapContainer center={center} zoom={12} scrollWheelZoom style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {waypointCoordinates.length > 0 && (
          <Polyline positions={waypointCoordinates} color="#4cc9f0" weight={4} opacity={0.9} />
        )}

        {noFlyZones?.map((zone, index) => (
          <Circle key={index} center={[zone.latitude, zone.longitude]} radius={zone.radius || 800} pathOptions={{ color: '#ef476f', fillColor: '#ef476f', fillOpacity: 0.15 }} />
        ))}

        {waypoints?.map((wp, idx) => (
          <Marker key={idx} position={[wp.latitude, wp.longitude]} icon={waypointIcon}>
            <Popup>
              <div>
                <div className="font-semibold">Waypoint {idx + 1}</div>
                <div className="text-sm text-slate-600">Altitude: {wp.altitude || 0} m</div>
              </div>
            </Popup>
          </Marker>
        ))}

        {droneLocation && (
          <Marker position={[droneLocation.latitude, droneLocation.longitude]} icon={droneMarkerIcon}>
            <Popup>
              <div>
                <div className="font-semibold">Drone Position</div>
                <div className="text-sm text-slate-600">Live telemetry lock enabled</div>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
