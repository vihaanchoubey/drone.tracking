import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MissionMap from '../components/MissionMap';
import { createMissionEntry, loadMissionState, saveMissionState } from '../utils/missionStorage';

export default function MissionPlanner() {
  const [formData, setFormData] = useState({
    title: '',
    type: 'Survey',
    altitude: 120,
    speed: 12,
    launch: '',
    priority: 'Medium',
    notes: '',
  });
  const [state, setState] = useState(() => loadMissionState());
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const previewWaypoints = [
    { latitude: 19.076 + 0.004, longitude: 72.8777 + 0.003, altitude: Number(formData.altitude) || 120 },
    { latitude: 19.082 + 0.004, longitude: 72.885 + 0.003, altitude: Number(formData.altitude) + 30 || 150 },
    { latitude: 19.089 + 0.004, longitude: 72.892 + 0.003, altitude: Number(formData.altitude) + 60 || 180 },
  ];

  useEffect(() => {
    saveMissionState(state);
  }, [state]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.title.trim()) {
      setMessage('Mission name is required.');
      return;
    }

    const mission = createMissionEntry(formData);
    setState((current) => ({ ...current, missions: [mission, ...current.missions], logs: [{ id: Date.now(), time: new Date().toLocaleString(), text: `Mission created: ${mission.title}` }, ...current.logs].slice(0, 20) }));
    setMessage('Mission saved successfully.');
    setFormData({ title: '', type: 'Survey', altitude: 120, speed: 12, launch: '', priority: 'Medium', notes: '' });
    setTimeout(() => navigate('/'), 500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl">
          <h1 className="text-3xl font-bold">Mission Builder</h1>
          <p className="mt-2 text-slate-400">Create missions, define altitude and speed targets, and send them to the operator console.</p>

          {message && <div className="mt-4 rounded-xl border border-emerald-700 bg-emerald-900/30 px-4 py-3 text-sm text-emerald-300">{message}</div>}

          <form onSubmit={handleSubmit} className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-slate-400">Mission Name</label>
                  <input name="title" value={formData.title} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2" required />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-400">Mission Type</label>
                  <select name="type" value={formData.type} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2">
                    <option>Survey</option>
                    <option>Inspection</option>
                    <option>Delivery</option>
                    <option>Search</option>
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-400">Altitude (m)</label>
                  <input type="number" name="altitude" value={formData.altitude} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2" />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-400">Speed (m/s)</label>
                  <input type="number" name="speed" value={formData.speed} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2" />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-400">Launch Point</label>
                  <input name="launch" value={formData.launch} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2" />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-slate-400">Priority</label>
                  <select name="priority" value={formData.priority} onChange={handleChange} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2">
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-400">Mission Notes</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} rows="4" className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2" />
              </div>
              <button type="submit" className="rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-slate-950">Save Mission</button>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
              <h2 className="text-xl font-semibold">Route Preview</h2>
              <MissionMap
                waypoints={previewWaypoints}
                droneLocation={{ latitude: 19.082, longitude: 72.884 }}
                noFlyZones={[{ latitude: 19.089, longitude: 72.892, radius: 900 }]}
              />
              <div className="mt-4">
                <h3 className="text-lg font-semibold">Saved Missions</h3>
                <div className="mt-3 space-y-3">
                  {state.missions.map((mission) => (
                    <div key={mission.id} className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                      <div className="font-semibold">{mission.title}</div>
                      <div className="mt-1 text-sm text-slate-400">{mission.type} • {mission.launch || 'Mission base'} • {mission.priority}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
