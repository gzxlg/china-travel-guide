import api from './index'

export const authApi = {
  // Login
  login(credentials) {
    return api.post('/auth/login', credentials)
  },

  // Register
  register(userData) {
    return api.post('/auth/register', userData)
  },

  // Get current user
  getMe() {
    return api.get('/auth/me')
  },

  // Update profile
  updateProfile(data) {
    return api.put('/auth/profile', data)
  },

  // Change password
  changePassword(data) {
    return api.put('/auth/password', data)
  }
}
