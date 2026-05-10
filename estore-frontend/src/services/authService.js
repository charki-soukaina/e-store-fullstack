import api from './api';

const authService = {
  // POST /api/auth/register
  register: (data) => api.post('/auth/register', data).then(r => r.data),

  // POST /api/auth/login
  login: (data) => api.post('/auth/login', data).then(r => r.data),
};

export default authService;