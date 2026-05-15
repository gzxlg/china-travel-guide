import api from './index'

export const travelApi = {
  // Get all destinations
  getAll(params = {}) {
    return api.get('/travel', { params })
  },

  // Get destination by ID
  getById(id, params = {}) {
    return api.get(`/travel/${id}`, { params })
  },

  // Search destinations
  search(query, params = {}) {
    return api.get(`/travel/search/${query}`, { params })
  },

  // Get popular destinations
  getPopular(params = {}) {
    return api.get('/travel/popular/list', { params })
  }
}
