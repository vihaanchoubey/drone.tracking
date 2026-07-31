export const STORAGE_KEY = 'aerostack-state-v1';

export function createDefaultState() {
  return {
    missions: [
      {
        id: 1,
        title: 'Survey Sector A',
        type: 'Survey',
        altitude: 120,
        speed: 12,
        launch: 'Bengaluru Airfield',
        priority: 'High',
        notes: 'High-res mapping over the northern corridor.',
        status: 'Active',
        battery: 88,
        flightHours: 2,
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        title: 'Inspection Route B',
        type: 'Inspection',
        altitude: 90,
        speed: 10,
        launch: 'Hyderabad Hub',
        priority: 'Medium',
        notes: 'Tower and line inspection payload.',
        status: 'Planning',
        battery: 94,
        flightHours: 0,
        createdAt: new Date().toISOString(),
      },
    ],
    logs: [
      { id: 1, time: '2026-08-01 09:00', text: 'Mission planner initialized for AeroOps Team.' },
      { id: 2, time: '2026-08-01 09:15', text: 'Telemetry feed connected to the local control station.' },
    ],
    telemetry: {
      mode: 'Standby',
      battery: 100,
      altitude: 0,
      speed: 0,
      gps: '19.0760, 72.8777',
      signal: -45,
    },
    analytics: {
      alt: [0, 12, 24, 35, 48],
      bat: [100, 97, 94, 90, 86],
    },
  };
}

export function loadMissionState() {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : createDefaultState();
  } catch (error) {
    console.error('Failed to load mission state', error);
    return createDefaultState();
  }
}

export function saveMissionState(state) {
  if (typeof window === 'undefined') return state;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  return state;
}

export function createMissionEntry(formData) {
  return {
    id: Date.now(),
    title: formData.title,
    type: formData.type || 'Survey',
    altitude: Number(formData.altitude || 120),
    speed: Number(formData.speed || 12),
    launch: formData.launch || 'Mission Base',
    priority: formData.priority || 'Medium',
    notes: formData.notes || 'Mission created from the console.',
    status: 'Planning',
    battery: 92,
    flightHours: 0,
    createdAt: new Date().toISOString(),
  };
}

export function addLogEntry(state, text) {
  const nextState = { ...state, logs: [{ id: Date.now(), time: new Date().toLocaleString(), text }, ...state.logs].slice(0, 20) };
  return saveMissionState(nextState);
}

export function getMissionStats(missions, telemetry) {
  const activeCount = missions.filter((mission) => mission.status === 'Active').length;
  const completedCount = missions.filter((mission) => mission.status === 'Completed').length;
  const avgBattery = missions.length
    ? Math.round(missions.reduce((sum, mission) => sum + (mission.battery || 0), 0) / missions.length)
    : Math.round(telemetry.battery || 0);
  const totalHours = missions.reduce((sum, mission) => sum + (mission.flightHours || 0), 0);

  return {
    totalMissions: missions.length,
    activeCount,
    completedCount,
    avgBattery,
    totalHours,
  };
}

export function getStatusBadgeClass(status) {
  switch (status) {
    case 'Active':
      return 'bg-emerald-900/70 text-emerald-300';
    case 'Completed':
      return 'bg-sky-900/70 text-sky-300';
    case 'Planning':
      return 'bg-amber-900/70 text-amber-300';
    default:
      return 'bg-rose-900/70 text-rose-300';
  }
}
