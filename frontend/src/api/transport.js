import api from './index'

export const transportApi = {
  // Get all transport guides
  getAll(params = {}) {
    return api.get('/transport', { params })
  },

  // Get transport guide by ID
  getById(id, params = {}) {
    return api.get(`/transport/${id}`, { params })
  },

  // Get transport by city
  getByCity(city, params = {}) {
    return api.get(`/transport/city/${city}`, { params })
  },

  // Get transport types
  getTypes() {
    return api.get('/transport/types/list')
  }
}
