import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend } from 'chart.js';
import MissionMap from '../components/MissionMap';
import { getMissionStats, getStatusBadgeClass, loadMissionState, saveMissionState } from '../utils/missionStorage';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

export default function Dashboard() {
  const [state, setState] = useState(() => loadMissionState());

  useEffect(() => {
    const timer = setInterval(() => {
      setState((current) => {
        const next = { ...current, telemetry: { ...current.telemetry, battery: Math.max(0, current.telemetry.battery - 0.4), speed: 8 + Math.random() * 8, altitude: Math.max(0, current.telemetry.altitude + (Math.random() - 0.5) * 20) } };
        const altSeries = [...(current.analytics?.alt || [0, 12, 24, 35, 48]), Math.round(next.telemetry.altitude)].slice(-8);
        const batSeries = [...(current.analytics?.bat || [100, 97, 94, 90, 86]), Math.round(next.telemetry.battery)].slice(-8);
        return { ...next, analytics: { alt: altSeries, bat: batSeries } };
      });
    }, 1800);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    saveMissionState(state);
  }, [state]);

  const stats = useMemo(() => getMissionStats(state.missions, state.telemetry), [state.missions, state.telemetry]);
  const lineData = useMemo(() => ({ labels: Array.from({ length: state.analytics.alt.length }, (_, i) => i + 1), datasets: [{ label: 'Altitude', data: state.analytics.alt, borderColor: '#06d6a0', backgroundColor: 'rgba(6,214,160,0.15)', fill: true, tension: 0.35 }] }), [state.analytics.alt]);
  const barData = useMemo(() => ({ labels: Array.from({ length: state.analytics.bat.length }, (_, i) => i + 1), datasets: [{ label: 'Battery', data: state.analytics.bat, backgroundColor: ['#06d6a0', '#4cc9f0', '#ffb703', '#ef476f', '#06d6a0', '#4cc9f0', '#ffb703', '#ef476f'] }] }), [state.analytics.bat]);

  const startMission = (missionId) => {
    setState((current) => ({
      ...current,
      missions: current.missions.map((mission) => mission.id === missionId ? { ...mission, status: 'Active', battery: 88 } : mission),
      telemetry: { ...current.telemetry, mode: 'Flying' },
      logs: [{ id: Date.now(), time: new Date().toLocaleString(), text: `Mission started: ${current.missions.find((m) => m.id === missionId)?.title || 'mission'}` }, ...current.logs ].slice(0, 20),
    }));
  };

  const completeMission = (missionId) => {
    setState((current) => ({
      ...current,
      missions: current.missions.map((mission) => mission.id === missionId ? { ...mission, status: 'Completed', flightHours: (mission.flightHours || 0) + 1, battery: Math.max(0, mission.battery - 5) } : mission),
      telemetry: { ...current.telemetry, mode: 'Standby', speed: 0, altitude: 0 },
      logs: [{ id: Date.now(), time: new Date().toLocaleString(), text: `Mission completed: ${current.missions.find((m) => m.id === missionId)?.title || 'mission'}` }, ...current.logs ].slice(0, 20),
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">AeroStack Mission Control</p>
              <h1 className="text-3xl font-bold mt-2">Dashboard, missions, analytics, logs, and live status in one console.</h1>
            </div>
            <div className="flex gap-3">
              <Link to="/missions" className="rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-slate-950">Create Mission</Link>
              <div className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm">Status: {state.telemetry.mode}</div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
            <p className="text-sm text-slate-400">Mission Count</p>
            <p className="text-3xl font-bold mt-2">{stats.totalMissions}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
            <p className="text-sm text-slate-400">Active Flights</p>
            <p className="text-3xl font-bold mt-2 text-emerald-400">{stats.activeCount}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
            <p className="text-sm text-slate-400">Avg Battery</p>
            <p className="text-3xl font-bold mt-2">{stats.avgBattery}%</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5">
            <p className="text-sm text-slate-400">Flight Hours</p>
            <p className="text-3xl font-bold mt-2">{stats.totalHours}h</p>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Mission Overview</h2>
              <div className="rounded-full bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">Live telemetry</div>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <p className="text-sm text-slate-400">Current altitude</p>
                <p className="text-2xl font-bold text-emerald-300">{state.telemetry.altitude} m</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <p className="text-sm text-slate-400">Current speed</p>
                <p className="text-2xl font-bold text-sky-300">{state.telemetry.speed} m/s</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <p className="text-sm text-slate-400">GPS position</p>
                <p className="text-lg font-semibold">{state.telemetry.gps}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                <p className="text-sm text-slate-400">Signal</p>
                <p className="text-2xl font-bold text-amber-300">{state.telemetry.signal} dBm</p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {state.missions.map((mission) => (
                <div key={mission.id} className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="font-semibold">{mission.title}</div>
                    <div className="text-sm text-slate-400">{mission.launch} • {mission.type} • {mission.priority}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusBadgeClass(mission.status)}`}>{mission.status}</span>
                    <button onClick={() => startMission(mission.id)} className="rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-slate-950">Start</button>
                    <button onClick={() => completeMission(mission.id)} className="rounded-lg border border-slate-700 px-3 py-2 text-sm">Done</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
            <h2 className="text-xl font-semibold">System Status</h2>
            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="text-sm text-slate-400">Flight mode</div>
                <div className="text-xl font-semibold mt-1">{state.telemetry.mode}</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="text-sm text-slate-400">Battery</div>
                <div className="text-xl font-semibold mt-1">{state.telemetry.battery}%</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="text-sm text-slate-400">Alerts</div>
                <div className="mt-2 text-sm text-amber-300">Battery still healthy • GPS lock stable • no critical errors</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
            <h2 className="text-xl font-semibold">Analytics</h2>
            <div className="mt-4 h-64">
              <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }} />
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
            <h2 className="text-xl font-semibold">Battery Health</h2>
            <div className="mt-4 h-64">
              <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 100 } } }} />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
            <h2 className="text-xl font-semibold">Flight Logs</h2>
            <div className="mt-4 space-y-3">
              {state.logs.map((log) => (
                <div key={log.id} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <div className="text-xs uppercase tracking-[0.25em] text-slate-500">{log.time}</div>
                  <div className="mt-1">{log.text}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6">
            <h2 className="text-xl font-semibold">Mission Map</h2>
            <p className="mt-2 text-sm text-slate-400">Route preview and live drone position are now available directly from the dashboard.</p>
            <div className="mt-4">
              <MissionMap
                waypoints={state.missions.slice(0, 4).map((mission, index) => ({ latitude: 19.076 + index * 0.006, longitude: 72.8777 + index * 0.005, altitude: mission.altitude }))}
                droneLocation={{ latitude: 19.082, longitude: 72.884 }}
                noFlyZones={[{ latitude: 19.089, longitude: 72.892, radius: 900 }]}
              />
            </div>
            <Link to="/missions" className="mt-5 inline-flex rounded-xl bg-sky-500 px-4 py-2 font-semibold text-slate-950">Open Mission Planner</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
