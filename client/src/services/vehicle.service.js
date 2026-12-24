import api from '@/lib/api';

export const vehicleApi = {
  list: (params) => api.get('/vehicles', { params }).then((r) => r.data.data),
  get: (id) => api.get(`/vehicles/${id}`).then((r) => r.data.data),
  availability: (id, params) =>
    api.get(`/vehicles/${id}/availability`, { params }).then((r) => r.data.data),

  // Owner
  createOwnerVehicle: (formData) =>
    api.post('/owner/vehicles', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data.data),
  myVehicles: () => api.get('/owner/vehicles').then((r) => r.data.data),
  updateOwnerVehicle: (id, payload) =>
    api.patch(`/owner/vehicles/${id}`, payload).then((r) => r.data.data),
  deleteOwnerVehicle: (id) =>
    api.delete(`/owner/vehicles/${id}`).then((r) => r.data.data),

  // Owner bookings + stats
  ownerBookings: (params) => api.get('/owner/bookings', { params }).then((r) => r.data.data),
  ownerBookingAction: (id, action, payload = {}) =>
    api.patch(`/owner/bookings/${id}/${action}`, payload).then((r) => r.data.data),
  ownerStats: () => api.get('/owner/bookings/stats').then((r) => r.data.data),

  // Customer bookings
  createBooking: (payload) => api.post('/bookings', payload).then((r) => r.data.data),
  myBookings: (params) => api.get('/bookings/me', { params }).then((r) => r.data.data),
  getBooking: (id) => api.get(`/bookings/${id}`).then((r) => r.data.data),
  cancelBooking: (id, reason) =>
    api.patch(`/bookings/${id}/cancel`, { reason }).then((r) => r.data.data),

  // License
  submitLicense: (formData) =>
    api.post('/license', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data.data),
  myLicense: () => api.get('/license/me').then((r) => r.data.data),

  // Meta
  locations: () => api.get('/locations').then((r) => r.data.data.items),
  categories: () => api.get('/categories').then((r) => r.data.data.items),
};

export const adminApi = {
  stats: () => api.get('/admin/stats').then((r) => r.data.data),
  users: (params) => api.get('/admin/users', { params }).then((r) => r.data.data),
  updateUser: (id, payload) => api.patch(`/admin/users/${id}`, payload).then((r) => r.data.data),

  shops: (params) => api.get('/admin/shops', { params }).then((r) => r.data.data),
  approveShop: (id) => api.patch(`/admin/shops/${id}/approve`).then((r) => r.data.data),
  rejectShop: (id, reason) =>
    api.patch(`/admin/shops/${id}/reject`, { reason }).then((r) => r.data.data),

  vehicles: (params) => api.get('/admin/vehicles', { params }).then((r) => r.data.data),
  approveVehicle: (id) => api.patch(`/admin/vehicles/${id}/approve`).then((r) => r.data.data),
  rejectVehicle: (id, reason) =>
    api.patch(`/admin/vehicles/${id}/reject`, { reason }).then((r) => r.data.data),

  bookings: (params) => api.get('/admin/bookings', { params }).then((r) => r.data.data),
  auditLogs: () => api.get('/admin/audit-logs').then((r) => r.data.data),
};