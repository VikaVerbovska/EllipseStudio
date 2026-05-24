import api from './client';
 
// ── Auth ────────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  getMe:    ()     => api.get('/auth/me'),
  updateMe: (data) => api.patch('/auth/me', data),
};
 
// ── Studio Classes ──────────────────────────────────────
export const classesApi = {
  getAll: (params) => api.get('/classes', { params }),
};
 
// ── Workouts ────────────────────────────────────────────
export const workoutsApi = {
  getAll:    ()     => api.get('/workouts'),
  getStats:  ()     => api.get('/workouts/stats'),
  create:    (data) => api.post('/workouts', data),
  delete:    (id)   => api.delete(`/workouts/${id}`),
};
 
// ── Progress ────────────────────────────────────────────
export const progressApi = {
  getAll: ()     => api.get('/progress'),
  add:    (data) => api.post('/progress', data),
  delete: (id)   => api.delete(`/progress/${id}`),
};
 
// ── Bookings ────────────────────────────────────────────
export const bookingsApi = {
  getAll:  ()         => api.get('/bookings'),
  create:  (classId)  => api.post(`/bookings/${classId}`),
  cancel:  (classId)  => api.delete(`/bookings/${classId}`),
};
 