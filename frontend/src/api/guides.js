import api from './index'

export const guideApi = {
  // Get all guides
  getAll(params = {}) {
    return api.get('/guides', { params })
  },

  // Get guide by ID
  getById(id, params = {}) {
    return api.get(`/guides/${id}`, { params })
  },

  // Get guides by category
  getByCategory(category, params = {}) {
    return api.get(`/guides/category/${category}`, { params })
  }
}
