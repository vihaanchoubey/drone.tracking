import create from 'zustand';

const demoUser = {
  id: 'local-operator',
  name: 'AeroOps Operator',
  email: 'ops@aerostack.local',
};

const getStoredUser = () => {
  if (typeof window === 'undefined') return demoUser;
  const saved = localStorage.getItem('user');
  return saved ? JSON.parse(saved) : demoUser;
};

export const useAuthStore = create((set) => ({
  isAuthenticated: true,
  user: getStoredUser(),
  token: typeof window !== 'undefined' ? (localStorage.getItem('token') || 'demo-token') : 'demo-token',

  login: (user, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    set({ isAuthenticated: true, user, token });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ isAuthenticated: false, user: null, token: null });
  },

  initialize: () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const user = getStoredUser();
    if (token || user) {
      set({ isAuthenticated: true, user, token: token || 'demo-token' });
      return;
    }

    localStorage.setItem('token', 'demo-token');
    localStorage.setItem('user', JSON.stringify(demoUser));
    set({ isAuthenticated: true, user: demoUser, token: 'demo-token' });
  },
}));
