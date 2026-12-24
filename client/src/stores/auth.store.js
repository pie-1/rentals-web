import { create } from 'zustand';
import api from '@/lib/api';

const loadUser = () => {
  try { return JSON.parse(localStorage.getItem('hr_user') || 'null'); }
  catch { return null; }
};

export const useAuthStore = create((set, get) => ({
  user: loadUser(),
  token: localStorage.getItem('hr_token'),
  loading: false,

  setAuth: ({ user, token }) => {
    localStorage.setItem('hr_token', token);
    localStorage.setItem('hr_user', JSON.stringify(user));
    set({ user, token });
  },

login: async (credentials) => {
  const { data } = await api.post('/auth/login', credentials);
  const user = data.data.user;
  get().setAuth({ user, token: data.data.token });
  return user; 
},

  register: async (payload) => {
    const { data } = await api.post('/auth/register', payload);
    get().setAuth({ user: data.data.user, token: data.data.token });
    return data.data.user;
  },

  refreshMe: async () => {
    if (!get().token) return null;
    const { data } = await api.get('/auth/me');
    localStorage.setItem('hr_user', JSON.stringify(data.data.user));
    set({ user: data.data.user });
    return data.data.user;
  },

  logout: () => {
    localStorage.removeItem('hr_token');
    localStorage.removeItem('hr_user');
    set({ user: null, token: null });
  },
}));