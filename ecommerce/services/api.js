// API Service - Axios Configuration
import axios from 'axios'

// Create axios instance
const api = axios.create({
  baseURL: process.env.API_URL || 'http://localhost:3000/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response) {
      // Handle specific status codes
      switch (error.response.status) {
        case 401:
          // Unauthorized - clear auth and redirect to login
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user')
          window.location.href = '/login'
          break
        case 403:
          console.error('Access forbidden')
          break
        case 404:
          console.error('Resource not found')
          break
        case 500:
          console.error('Server error')
          break
      }
    } else if (error.request) {
      console.error('No response received:', error.request)
    } else {
      console.error('Error setting up request:', error.message)
    }
    return Promise.reject(error)
  }
)

// API Methods
export default {
  // Auth endpoints
  auth: {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
    logout: () => api.post('/auth/logout'),
    getProfile: () => api.get('/auth/profile'),
    updateProfile: (data) => api.put('/auth/profile', data),
    refreshToken: () => api.post('/auth/refresh'),
    forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
    resetPassword: (token, password) => api.post('/auth/reset-password', { token, password })
  },

  // Products endpoints
  products: {
    getAll: (params) => api.get('/products', { params }),
    getById: (id) => api.get(`/products/${id}`),
    getByCategory: (categoryId, params) => api.get(`/products/category/${categoryId}`, { params }),
    search: (query, params) => api.get('/products/search', { params: { q: query, ...params } }),
    getCategories: () => api.get('/categories'),
    getFeatured: () => api.get('/products/featured'),
    getBestSellers: () => api.get('/products/best-sellers'),
    getRelated: (productId) => api.get(`/products/${productId}/related`)
  },

  // Cart endpoints (optional if using backend cart)
  cart: {
    get: () => api.get('/cart'),
    add: (item) => api.post('/cart/items', item),
    update: (itemId, quantity) => api.put(`/cart/items/${itemId}`, { quantity }),
    remove: (itemId) => api.delete(`/cart/items/${itemId}`),
    clear: () => api.delete('/cart'),
    sync: (cartItems) => api.post('/cart/sync', { items: cartItems })
  },

  // Wishlist endpoints
  wishlist: {
    get: () => api.get('/wishlist'),
    add: (productId) => api.post('/wishlist/items', { productId }),
    remove: (productId) => api.delete(`/wishlist/items/${productId}`),
    clear: () => api.delete('/wishlist')
  },

  // Orders endpoints
  orders: {
    create: (orderData) => api.post('/orders', orderData),
    getAll: (params) => api.get('/orders', { params }),
    getById: (orderId) => api.get(`/orders/${orderId}`),
    cancel: (orderId) => api.put(`/orders/${orderId}/cancel`),
    updatePaymentStatus: (orderId, status) => api.put(`/orders/${orderId}/payment`, { status })
  },

  // Payment endpoints
  payment: {
    createIntent: (amount, currency) => api.post('/payment/intent', { amount, currency }),
    confirm: (paymentId, data) => api.post(`/payment/${paymentId}/confirm`, data),
    getPaymentMethods: () => api.get('/payment/methods')
  },

  // Reviews endpoints
  reviews: {
    getByProduct: (productId) => api.get(`/products/${productId}/reviews`),
    create: (productId, review) => api.post(`/products/${productId}/reviews`, review),
    update: (reviewId, review) => api.put(`/reviews/${reviewId}`, review),
    delete: (reviewId) => api.delete(`/reviews/${reviewId}`)
  }
}

// Export axios instance for custom usage
export { api }
